/// <reference types="@testing-library/jest-dom" />
import { fireEvent, render, screen } from "@testing-library/react";
import Notes from "./Notes";

const setDraggedEl = jest.fn();

describe("Note", () => {
  test("it renders without crashing", () => {
    const notes = [
      {
        count: 1,
        top: 75,
        left: 75,
        height: 225,
        width: 225,
      },
    ];
    render(<Notes notes={notes} setDraggedEl={setDraggedEl} />);

    const noteEl = screen.getByTestId("note-1");
    expect(noteEl).toBeInTheDocument();
    expect(noteEl).toHaveClass("note");
    expect(noteEl.style.top).toBe("75px");
    expect(noteEl.style.left).toBe("75px");
    expect(noteEl.style.height).toBe("225px");
    expect(noteEl.style.width).toBe("225px");
  });

  test("it handles drag operations", () => {
    const notes = [
      {
        count: 1,
        top: 75,
        left: 75,
        height: 225,
        width: 225,
      },
    ];
    render(<Notes notes={notes} setDraggedEl={setDraggedEl} />);

    const noteEl = screen.getByTestId("note-1");
    expect(noteEl).toBeInTheDocument();

    const mockDataTransfer = {
      effectAllowed: "",
      setDragImage: jest.fn(),
      setData: jest.fn(),
    };

    fireEvent.dragStart(noteEl, {
      dataTransfer: mockDataTransfer,
    });

    expect(mockDataTransfer.effectAllowed).toBe("copy");
    expect(mockDataTransfer.setDragImage).toHaveBeenCalledWith(
      noteEl,
      noteEl.offsetWidth / 2,
      noteEl.offsetHeight,
    );
    expect(mockDataTransfer.setData).toHaveBeenCalledWith("text/html", noteEl.innerHTML);
    expect(setDraggedEl).toHaveBeenCalledWith(noteEl);

    fireEvent.dragEnd(noteEl);
    expect(setDraggedEl).toHaveBeenCalledWith(null);
  });

  test("mouse down does nothing", () => {
    const notes = [
      {
        count: 1,
        top: 75,
        left: 75,
        height: 225,
        width: 225,
      },
    ];
    render(<Notes notes={notes} setDraggedEl={setDraggedEl} />);

    const noteEl = screen.getByTestId("note-1");
    expect(noteEl).toBeInTheDocument();

    fireEvent.mouseDown(noteEl);
    expect(screen.queryByTestId("outline")).not.toBeInTheDocument();
  });

  test("mouse move does nothing", () => {
    const notes = [
      {
        count: 1,
        top: 75,
        left: 75,
        height: 225,
        width: 225,
      },
    ];
    render(<Notes notes={notes} setDraggedEl={setDraggedEl} />);

    const noteEl = screen.getByTestId("note-1");
    expect(noteEl).toBeInTheDocument();

    fireEvent.mouseMove(noteEl, { clientX: 100, clientY: 100 });
    expect(screen.queryByTestId("outline")).not.toBeInTheDocument();
  });

  test("mouse up does nothing", () => {
    const notes = [
      {
        count: 1,
        top: 75,
        left: 75,
        height: 225,
        width: 225,
      },
    ];
    render(<Notes notes={notes} setDraggedEl={setDraggedEl} />);

    const noteEl = screen.getByTestId("note-1");
    expect(noteEl).toBeInTheDocument();

    fireEvent.mouseUp(noteEl);
    expect(screen.queryByTestId("outline")).not.toBeInTheDocument();
  });
});
