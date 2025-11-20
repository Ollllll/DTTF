import React from "react";

type Props = {
  label: string;
};

export default function Input({ label: label }: Props) {
  return (
    <div className="mb-3">
      <label>{label}</label>
      <input type="text" placeholder={label} />
    </div>
  );
}
