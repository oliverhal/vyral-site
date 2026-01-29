"use client";

export default function VyralMark({ light = false }: { light?: boolean }) {
  return (
    <div
      className={`vyral-mark select-none ${light ? "text-white" : "text-vyral-black"}`}
    >
      VYRAL
    </div>
  );
}
