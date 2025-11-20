import React from "react";

type Props = {
  children?: React.ReactNode;
  className?: string;
};

export default function ButtonGroup({ children, className }: Props) {
  return (
    <div className={`${className} flex flex-row space-x-4`}>{children}</div>
  );
}
