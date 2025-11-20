import React from "react";

type Props = {
  progress: number;
};

export default function ProgressBar({ progress }: Props) {
  return (
    <div className="bg-slate-500 h-2 w-72">
      <div
        className="bg-orange-600 h-2"
        style={{
          width: `${progress}%`,
        }}
      ></div>
    </div>
  );
}
