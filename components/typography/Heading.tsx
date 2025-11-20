import React from "react";

type Props = {
  children: React.ReactNode;
  type?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  className?: string;
};

export default function Heading({ children, type = "h1", className }: Props) {
  let fontSize = new Map<string, string>([
    ["h1", "text-5xl"],
    ["h2", "text-4xl"],
    ["h3", "text-3xl"],
    ["h4", "text-2xl"],
    ["h5", "text-xl"],
    ["h6", "text-lg"],
  ]);

  return (
    <div
      className={`${fontSize.get(
        type,
      )} font-bold mt-0 mb-6 border-l-4 border-l-orange-500 pl-4 ${className}`}
    >
      {children}
    </div>
  );
}
