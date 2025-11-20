import React, { CSSProperties } from "react";

type Props = {
  className?: string;
  children: React.ReactNode;
  style?: CSSProperties;
  key?: string;
};

export default function Card({ className, children, style, key }: Props) {
  return (
    <div
      style={style}
      className={"bg-slate-800 p-4 rounded-lg " + className}
      key={key}
    >
      {children}
    </div>
  );
}
