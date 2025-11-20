import { useSession } from "next-auth/react";
import React from "react";

type Props = {
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  children?: React.ReactNode;
  fullWidth?: boolean;
  style?: "default" | "add" | "delete";
  className?: string;
  onContextMenu?: () => void;
  demoLock?: boolean | null;
};

export default function Button({
  children,
  type,
  onClick,
  style = "default",
  fullWidth = false,
  className = "",
  onContextMenu = () => {},
  demoLock = false,
}: Props) {
  //useSession
  const session = useSession();

  function computeTypeStyles() {
    let typeStyle = "";

    switch (style) {
      case "default":
        typeStyle = "";
        break;
      case "add":
        typeStyle = "border-2 border-dotted border-gray-400";
        break;
      case "delete":
        typeStyle =
          "border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white";
        break;
      default:
        typeStyle = "";
        break;
    }

    let fullWidthStyle = fullWidth ? "w-full" : "";

    return `${typeStyle} ${fullWidthStyle} ${className}`;
  }

  if (demoLock && (session?.data?.user as any)?.role === "DEMO") {
    onClick = function () {
      alert("This function is not available in demo mode!");
    };
    onContextMenu = function () {
      alert("This function is not available in demo mode!");
    };
    type = "button";
  }

  return (
    <button
      onClick={onClick}
      className={`${computeTypeStyles()}`}
      onContextMenu={onContextMenu}
      type={type}
    >
      {children}
    </button>
  );
}
