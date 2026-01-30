/// <reference types="@testing-library/jest-dom" />
import { render, screen } from "@testing-library/react";
import Note from "./Note";

describe("Note", () => {
  test("it renders without crashing", () => {
    render(<Note count={1} top={75} left={75} height={225} width={225} />);

    const noteEl = screen.getByTestId("note-1");
    expect(noteEl).toBeInTheDocument();
    expect(noteEl).toHaveClass("note");
    expect(noteEl.style.top).toBe("75px");
    expect(noteEl.style.left).toBe("75px");
    expect(noteEl.style.height).toBe("225px");
    expect(noteEl.style.width).toBe("225px");
  });
});
