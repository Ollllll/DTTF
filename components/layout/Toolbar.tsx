import React from "react";
import Container from "./container";

type Props = {
  heading: string;
  children?: React.ReactNode;
  leftElement?: React.ReactNode; // New prop to support any element on left
};

export default function Toolbar({
  children,
  heading = "Toolbar",
  leftElement,
}: Props) {
  return (
    <div className="bg-slate-900 py-4">
      <Container className="flex justify-between items-center content-center">
        <div className="flex items-center">
          {leftElement && <div className="mr-3">{leftElement}</div>}
          <h1 className="text-xl font-bold">{heading}</h1>
        </div>
        {children}
      </Container>
    </div>
  );
}
