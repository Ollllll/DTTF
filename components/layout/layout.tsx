import Header from "./header";
import { useEffect } from "react";
import { useSession, getSession } from "next-auth/react";
import { useRouter } from "next/router";
import Footer from "./Footer";
import CookieConsent from "react-cookie-consent";

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  const { data: session, status } = useSession();
  const router = useRouter();

  function inUnauthorizedRoute() {
    return (
      router.pathname === "/" ||
      router.pathname === "/imprint" ||
      router.pathname.startsWith("/courses") ||
      router.pathname.startsWith("/auth")
    );
  }

  useEffect(() => {
    if (status === "unauthenticated" && !inUnauthorizedRoute()) {
      router.push("/");
    }
    //Add dark mode to the page for shadcn popup, I can't find <body>...
    document.querySelector("body")?.classList.add("dark");
  }, [status]);

  return (
    <>
      <div className="flex flex-col min-h-screen">
        <Header className="flex-0" />
        <div className="flex-1">{children}</div>
        <Footer className="flex-0" />
      </div>
      <div id="modals"></div>
      <CookieConsent>
        This website uses cookies to enhance the user experience.
      </CookieConsent>
    </>
  );
}
