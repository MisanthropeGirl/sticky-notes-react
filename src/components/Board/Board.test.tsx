/// <reference types="@testing-library/jest-dom" />
import { fireEvent, render, screen } from "@testing-library/react";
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
});
