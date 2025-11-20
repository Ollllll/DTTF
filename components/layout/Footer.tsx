import { useSession } from "next-auth/react";
import React from "react";
import Container from "./container";

type Props = {
  className?: string;
};

export default function Footer({ className }: Props) {
  const { data: session } = useSession();

  return (
    <footer className={`bg-slate-800 ${className}`}>
      <Container className="my-4 text-base text-slate-400">
        digitaltwinacademy | Current Role: {(session?.user as any)?.role}
      </Container>
    </footer>
  );
}
