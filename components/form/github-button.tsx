import React from "react";

type Props = {
  children: React.ReactNode;
  onClick: () => void;
};

export default function GithubButton({ children, onClick }: Props) {
  return (
    <button onClick={onClick} className="w-full">
      {children}
    </button>
  );
}
