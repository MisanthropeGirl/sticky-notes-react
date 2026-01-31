/// <reference types="vite/client" />
import { type DragEvent } from "react";
import "./Bin.css";
import binImg from "../../assets/bin.png";

interface BinProps {
  handleDragOver: (e: DragEvent) => void;
  handleDrop: (e: DragEvent) => void;
}

function Bin({ handleDragOver, handleDrop }: BinProps) {
  return (
    <div className="bin">
      <img src={binImg} alt="Rubbish bin" onDragOver={handleDragOver} onDrop={handleDrop} />
    </div>
  );
}

export default Bin;
