import React from "react";

type Props = {
  children?: React.ReactNode;
  title: string;
  data?: string;
};

export default function ErrorMessage({ title, data }: Props) {
  return (
    <div
      className="
    bg-red-700 text-gray-100 px-2 py-2 rounded relative font-bold my-2"
    >
      <span className="block text-xl mb-2">{title}</span>
      {data && <pre className="bg-gray-900 text-gray-300 p-4">{data}</pre>}
    </div>
  );
}
