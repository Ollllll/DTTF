import React from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";

type Props = {};

export default function LoginBtn() {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const session = useSession();
  const [open, setOpen] = React.useState(false);
  if (session.data?.user) {
    return (
      <>
        <button
          id="dropdownDefaultButton"
          onClick={() => setOpen(!open)}
          className="text-center inline-flex items-center border-none px-0"
          type="button"
        >
          {" "}
          {session.data.user.name}
          {
            // <img
            //   alt="Avatar image"
            //   src="https://www.gravatar.com/avatar/HASH" // TODO: get gravatar hash from session
            //   className="rounded-full h-8 ml-4 cursor-pointer"
            // />
          }
          <svg
            className="w-4 h-4 ml-2"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 9l-7 7-7-7"
            ></path>
          </svg>
        </button>
        <div className="relative">
          <div
            id="dropdown"
            className={`${
              open ? "" : "hidden"
            } z-10 bg-white divide-y absolute right-0 top-4 divide-gray-100 rounded shadow w-44 dark:bg-gray-700`}
          >
            <ul
              className="py-1 text-sm text-gray-700 dark:text-gray-200"
              aria-labelledby="dropdownDefaultButton"
            >
              <li>
                <Link
                  href="/profile"
                  className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                >
                  Profile
                </Link>
              </li>
              <li>
                <a
                  href="#"
                  className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                  onClick={() =>
                    signOut({
                      callbackUrl: "/",
                    })
                  }
                >
                  Logout
                </a>
              </li>
            </ul>
          </div>
        </div>
      </>
    );
  }
  return (
    <button
      onClick={() => signIn()}
      className="inline-flex items-center bg-gray-800 border-0 py-1 px-3 focus:outline-none hover:bg-gray-700 rounded text-base mt-4 md:mt-0"
    >
      Sign in
    </button>
  );
}
