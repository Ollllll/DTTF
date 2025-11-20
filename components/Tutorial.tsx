import Image from "next/image";
import React from "react";

type Props = {
  title: string;
  description: string;
  requirements: string[];
  videoUrl: string;
  children?: React.ReactNode;
};

export function TutorialStep({
  iconUrl,
  title,
}: {
  iconUrl: string;
  title: string;
}) {
  return (
    <div className="flex flex-row items-center gap-2">
      <Image alt="" src={iconUrl} className="w-8 h-8" />
      <h1 className="text-lg">{title}</h1>
    </div>
  );
}

export default function Tutorial({
  title,
  description,
  requirements,
  videoUrl,
  children,
}: Props) {
  return (
    <div className="grid grid-cols-3 gap-4 bg-slate-800 p-4 mb-4 border-orange-600 border-2">
      <div>
        <h1 className="text-4xl mb-2">{title}</h1>
        <p className="text-lg mb-4">{description}</p>
        <p className="mt-2">
          <b>Requirements:</b>
        </p>
        <ul className="list-disc list-inside">
          {requirements.map((requirement, index) => (
            <li key={index}>{requirement}</li>
          ))}
        </ul>
      </div>
      <div>{children}</div>
      <video src={videoUrl} controls width="100%" height="auto" />
    </div>
  );
}
