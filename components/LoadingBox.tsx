import React from "react";

type Props = {
  height?: string;
  marginY?: string;
};

export default function LoadingBox({ height = "8", marginY = "2" }: Props) {
  return (
    <div
      className={`w-full h-${height} bg-slate-600 rounded animate-pulse my-${marginY}`}
    ></div>
  );
}
