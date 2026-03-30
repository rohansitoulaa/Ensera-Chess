import React from "react";
import { Chessboard } from "react-chessboard";

interface GameBoardProps {
  fen: string;
  onDrop: (source: string, target: string) => boolean;
  disabled: boolean;
  orientation: "white" | "black";
}

export default function GameBoard({
  fen,
  onDrop,
  disabled,
  orientation,
}: GameBoardProps) {
  return (
    <div className="flex justify-center">
      <Chessboard
        position={fen}
        onPieceDrop={onDrop}
        boardWidth={400}
        boardOrientation={orientation}
        arePiecesDraggable={!disabled}
        animationDuration={200}
      />
    </div>
  );
}
