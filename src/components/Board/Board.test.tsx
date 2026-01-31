/// <reference types="@testing-library/jest-dom" />
import { createEvent, fireEvent, render, screen } from "@testing-library/react";
import Board from "./Board";

describe("Board", () => {
  test("it renders without crashing", () => {
    render(<Board />);

    expect(screen.getByRole("main")).toBeInTheDocument();
  });

  test("it creates an outline when the mouse is clicked", () => {
    render(<Board />);

    const board = screen.getByRole("main");
    fireEvent.mouseDown(board, { clientX: 50, clientY: 50 });

    const outlineEl = screen.getByTestId("outline");
    expect(outlineEl).toBeInTheDocument();
    expect(outlineEl).toHaveClass("outline");
    expect(outlineEl.style.top).toBe("50px");
    expect(outlineEl.style.left).toBe("50px");
  });

  test("the outline expands when the mouse is dragged", async () => {
    render(<Board />);

    const board = screen.getByRole("main");
    fireEvent.mouseDown(board, { clientX: 50, clientY: 50 });
    fireEvent.mouseMove(board, { clientX: 100, clientY: 100 });

    const outlineEl = screen.getByTestId("outline");
    expect(outlineEl).toBeInTheDocument();
    expect(outlineEl).toHaveClass("outline");
    expect(outlineEl.style.top).toBe("50px");
    expect(outlineEl.style.left).toBe("50px");
    expect(outlineEl.style.height).toBe("50px");
    expect(outlineEl.style.width).toBe("50px");

    fireEvent.mouseMove(board, { clientX: 0, clientY: 0 });
    expect(outlineEl.style.top).toBe("0px");
    expect(outlineEl.style.left).toBe("0px");
    expect(outlineEl.style.height).toBe("50px");
    expect(outlineEl.style.width).toBe("50px");
  });

  test("nothing happens if the mouse is moved without being clicked", () => {
    render(<Board />);

    const board = screen.getByRole("main");
    fireEvent.mouseMove(board, { clientX: 100, clientY: 100 });

    const outlineEl = screen.queryByTestId("outline");
    expect(outlineEl).not.toBeInTheDocument();
  });

  test("it creates a note when the mouse is released", () => {
    render(<Board />);

    const board = screen.getByRole("main");
    fireEvent.mouseDown(board, { clientX: 50, clientY: 50 });
    fireEvent.mouseMove(board, { clientX: 250, clientY: 250 });
    fireEvent.mouseUp(board);

    expect(screen.queryByTestId("outline")).not.toBeInTheDocument();

    const noteEl = screen.getByTestId("note-1");
    expect(noteEl).toBeInTheDocument();
    expect(noteEl).toHaveClass("note");
    expect(noteEl.style.top).toBe("50px");
    expect(noteEl.style.left).toBe("50px");
    expect(noteEl.style.height).toBe("200px");
    expect(noteEl.style.width).toBe("200px");
  });

  test("it doesn't creates a note when the mouse is released if the size is too small", () => {
    render(<Board />);

    const board = screen.getByRole("main");
    fireEvent.mouseDown(board, { clientX: 50, clientY: 50 });
    fireEvent.mouseMove(board, { clientX: 70, clientY: 70 });
    fireEvent.mouseUp(board);

    expect(screen.queryByTestId("outline")).not.toBeInTheDocument();
    expect(screen.queryByTestId("note-1")).not.toBeInTheDocument();
  });

  test("it does nothing when the mouse is released and there is no outine", () => {
    render(<Board />);

    const board = screen.getByRole("main");
    fireEvent.mouseUp(board);

    expect(screen.queryByTestId("outline")).not.toBeInTheDocument();
    expect(screen.queryByTestId("note-1")).not.toBeInTheDocument();
  });

  test("notes can be moved", async () => {
    render(<Board />);

    const board = screen.getByRole("main");
    fireEvent.mouseDown(board, { clientX: 50, clientY: 50, pageX: 50, pageY: 50 });
    fireEvent.mouseMove(board, { clientX: 250, clientY: 250, pageX: 250, pageY: 250 });
    fireEvent.mouseUp(board);

    expect(screen.queryByTestId("outline")).not.toBeInTheDocument();

    const noteEl = screen.getByTestId("note-1");
    expect(noteEl).toBeInTheDocument();

    const mockDataTransfer = {
      effectAllowed: "",
      dropEffect: "",
      setDragImage: jest.fn(),
      setData: jest.fn(),
    };

    // Mock the dataset since JSDOM doesn't populate it properly
    Object.defineProperty(noteEl, "dataset", {
      value: { noteid: "1" },
      writable: true,
    });

    fireEvent.dragStart(noteEl, {
      dataTransfer: mockDataTransfer,
    });

    expect(mockDataTransfer.effectAllowed).toBe("copy");

    fireEvent.dragOver(board, {
      dataTransfer: mockDataTransfer,
      pageX: 300,
      pageY: 300,
    });

    // Using fireEvent.drop(board, {...} doesn't populate pageX/pageY
    const dropEventInit = {
      dataTransfer: mockDataTransfer,
      bubbles: true,
      cancelable: true,
    };

    const dropEvent = createEvent.drop(board, dropEventInit);
    Object.defineProperty(dropEvent, "pageX", { value: 300, writable: false });
    Object.defineProperty(dropEvent, "pageY", { value: 300, writable: false });

    fireEvent(board, dropEvent);

    expect(noteEl.style.top).toBe("100px");
    expect(noteEl.style.left).toBe("200px");
  });

  test("notes can be deleted", async () => {
    render(<Board />);

    const board = screen.getByRole("main");
    fireEvent.mouseDown(board, { clientX: 50, clientY: 50, pageX: 50, pageY: 50 });
    fireEvent.mouseMove(board, { clientX: 250, clientY: 250, pageX: 250, pageY: 250 });
    fireEvent.mouseUp(board);

    expect(screen.queryByTestId("outline")).not.toBeInTheDocument();

    const noteEl = screen.getByTestId("note-1");
    expect(noteEl).toBeInTheDocument();

    // Get the bin element - it should have class "bin" or be inside an element with that class
    const binElement = document.querySelector(".bin");
    expect(binElement).toBeInTheDocument();

    const mockDataTransfer = {
      effectAllowed: "",
      dropEffect: "",
      setDragImage: jest.fn(),
      setData: jest.fn(),
    };

    // Mock the dataset since JSDOM doesn't populate it properly
    Object.defineProperty(noteEl, "dataset", {
      value: { noteid: "1" },
      writable: true,
    });

    fireEvent.dragStart(noteEl, {
      dataTransfer: mockDataTransfer,
    });

    expect(mockDataTransfer.effectAllowed).toBe("copy");

    fireEvent.dragOver(board, {
      dataTransfer: mockDataTransfer,
      pageX: 1024,
      pageY: 768,
    });

    // Using fireEvent.drop(board, {...} doesn't populate pageX/pageY
    const dropEventInit = {
      dataTransfer: mockDataTransfer,
      bubbles: true,
      cancelable: true,
    };

    const dropEvent = createEvent.drop(binElement!, dropEventInit);
    Object.defineProperty(dropEvent, "pageX", { value: 1024, writable: false });
    Object.defineProperty(dropEvent, "pageY", { value: 768, writable: false });

    fireEvent(binElement!, dropEvent);

    expect(noteEl).not.toBeInTheDocument();
  });
});
