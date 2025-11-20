import { signIn, signOut, useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import IconDevice from "../icons/device";
import LoginBtn from "../login-btn";
import NavLink from "./NavLink";

type Props = {
  className?: string;
};

export default function Header({ className }: Props) {
  const session = useSession();
  let menu: React.ReactNode = <></>;

  if (session.data?.user) {
    menu = (
      <>
        <NavLink route="/" title="Home" description="Overview & Apps" />
        <NavLink
          route="/devices"
          title="Devices"
          description="Data Source Integration"
          displayRoles={["ADMIN", "USER"]}
        />
        <NavLink
          route="/dashboards"
          title="Dashboards"
          description="IIOT Power BI"
        />
        <NavLink
          route="/locations"
          title="Locations"
          description="Explore Locations"
        />
        <NavLink
          route="/arhand"
          title="AR Hand"
          description="AR Hand Tutorial"
        />
        <NavLink
          route="/courses"
          title="Courses"
          description="Learn"
          displayRoles={["ADMIN", "USER"]}
        />
        <NavLink
          route="/courses"
          title="Courses"
          description="Learn"
          displayRoles={["ADMIN", "USER"]}
        />
        <NavLink
          route="/media"
          title="Media"
          description="Upload Models, Images, ..."
          displayRoles={["ADMIN", "USER"]}
        />
        <NavLink
          route="/users"
          title="Users"
          description="User Management"
          displayRoles={["ADMIN"]}
        />
      </>
    );
  } else {
    menu = (
      <>
        <NavLink route="/" title="Start" description="Information" />
        <NavLink route="/courses" title="Courses" description="Learn" />
      </>
    );
  }

  return (
    <header
      className={`text-gray-400 0 body-font py-2 bg-slate-800 ${className}`}
    >
      <div className="container mx-auto flex flex-wrap flex-col md:flex-row items-center">
        <img alt="Logo" src="/ywa.jpeg" className="h-12 rounded-lg" />
        <Link
          href="/info"
          className="flex title-font font-medium items-center text-white mb-4 md:mb-0"
        >
          <span className="ml-3 text-xl">DigitalTwinApp</span>
        </Link>
        <nav className="md:mr-auto md:ml-4 md:py-1 md:pl-4 md:border-l md:border-gray-700	flex flex-wrap items-center text-base justify-center">
          {menu}
        </nav>
        <LoginBtn />
      </div>
    </header>
  );
}
