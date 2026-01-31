import { type DragEvent } from "react";
import "./Notes.css";

export interface NoteSetup {
  count: number;
  top: number;
  left: number;
  height: number;
  width: number;
}

interface NotesProps {
  notes: NoteSetup[];
  setDraggedEl: (el: HTMLElement | null) => void;
}

function Note({ notes, setDraggedEl }: NotesProps) {
  const handleDragStart = (e: DragEvent) => {
    const el = e.currentTarget as HTMLElement;

    e.dataTransfer.effectAllowed = "copy";
    e.dataTransfer.setDragImage(el, el.offsetWidth / 2, el.offsetHeight);
    e.dataTransfer.setData("text/html", el.innerHTML);

    setDraggedEl(el);
  };

  const handleDragEnd = () => {
    setDraggedEl(null);
  };

  return notes.map((note: NoteSetup) => (
    <section
      key={note.count}
      className="note"
      draggable="true"
      onMouseDown={e => e.stopPropagation()}
      onMouseMove={e => e.stopPropagation()}
      onMouseUp={e => e.stopPropagation()}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      style={{ top: note.top, left: note.left, height: note.height, width: note.width }}
      data-noteid={note.count}
      data-testid={`note-${note.count}`}
    >
      <header>Note {note.count}</header>
    </section>
  ));
}

export default Note;
