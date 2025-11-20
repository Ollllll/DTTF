import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/router";
import React from "react";

type Props = {
  route: string;
  title: string;
  description: string;
  displayRoles?: string[];
};

export default function NavLink({
  route,
  title,
  description,
  displayRoles,
}: Props) {
  const router = useRouter();
  const { data: session, status } = useSession();

  if (displayRoles && !displayRoles.includes((session?.user as any).role)) {
    return <></>;
  }
  const isActive = () => {
    if (route === "/") return router.pathname == route;
    return router.pathname.startsWith(route);
  };

  return (
    <Link
      href={route}
      className={
        (isActive() ? "bg-slate-600 text-gray-100" : "") +
        " mr-5 hover:text-white cursor-pointer flex-col text-center p-2 rounded hover:bg-slate-700"
      }
    >
      <div className="font-bold">{title}</div>
      {/* <div
        className={
          (router.pathname == route ? "text-gray-100" : "") +
          "text-gray-400 text-xs w-full"
        }
      >
        {description}
      </div> */}
    </Link>
  );
}
