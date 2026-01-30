import "./Note.css";

export interface NoteSetup {
  count: number;
  top: number;
  left: number;
  height: number;
  width: number;
}

function Note({ count, top, left, height, width }: NoteSetup) {
  return (
    <section className="note" data-testid={`note-${count}`} style={{ top, left, height, width }}>
      <header>Note {count}</header>
    </section>
  );
}

export default Note;
