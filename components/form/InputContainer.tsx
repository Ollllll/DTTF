import React from "react";

type Props = {
  children: React.ReactNode;
};

export default function InputContainer({ children }: Props) {
  return <div className="mb-3">{children}</div>;
}
