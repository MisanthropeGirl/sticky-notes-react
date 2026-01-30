import { useRef, useState, type MouseEvent } from "react";
import Note, { type NoteSetup } from "../Note/Note";
import "./Board.css";

function Board() {
  const [isDrawing, setIsDrawing] = useState(false);
  const [originX, setOriginX] = useState(0);
  const [originY, setOriginY] = useState(0);
  const [outline, setOutline] = useState<HTMLDivElement | null>(null);

  const [notes, setNotes] = useState<NoteSetup[]>([]);

  const mainEl = useRef<HTMLElement>(document.getElementsByTagName("main")[0]);

  const mouseDownHandler = (e: MouseEvent<HTMLElement>) => {
    setIsDrawing(true);

    const x = e.pageX;
    setOriginX(x);

    const y = e.pageY;
    setOriginY(y);

    const newOutline = document.createElement("div");
    newOutline.classList.add("outline");
    newOutline.dataset.testid = "outline";
    newOutline.style.top = `${y}px`;
    newOutline.style.left = `${x}px`;
    newOutline.style.height = `0px`;
    newOutline.style.width = `0px`;

    mainEl.current!.appendChild(newOutline);
    setOutline(newOutline);
  };

  const mouseMoveHandler = (e: MouseEvent<HTMLElement>) => {
    if (isDrawing) {
      const currX = e.pageX;
      const currY = e.pageY;

      outline!.style.top = currY < originY ? `${currY}px` : `${originY}px`;
      outline!.style.left = currX < originX ? `${currX}px` : `${originX}px`;

      outline!.style.width = `${Math.abs(currX - originX)}px`;
      outline!.style.height = `${Math.abs(currY - originY)}px`;
    }
  };

  const mouseUpHandler = () => {
    setIsDrawing(false);

    const newNote = {
      count: notes.length + 1,
      top: parseInt(outline!.style.top),
      left: parseInt(outline!.style.left),
      width: parseInt(outline!.style.width),
      height: parseInt(outline!.style.height),
    };

    outline!.remove();
    setOutline(null);

    // if the mouse hasn't moved by more than 25px in every direction then assume unwanted
    if (newNote.width < 25 || newNote.height < 25) {
      return;
    }

    setNotes([...notes, newNote]);
  };

  return (
    <main
      ref={mainEl}
      onMouseDown={mouseDownHandler}
      onMouseMove={mouseMoveHandler}
      onMouseUp={mouseUpHandler}
      data-testid="board"
    >
      {notes.map((note: NoteSetup) => (
        <Note
          key={note.count}
          count={note.count}
          top={note.top}
          left={note.left}
          height={note.height}
          width={note.width}
        />
      ))}
    </main>
  );
}

export default Board;
