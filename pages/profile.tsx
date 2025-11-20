import { GetServerSidePropsContext, InferGetServerSidePropsType } from "next";
import { getServerSession } from "next-auth/next";
import { useSession } from "next-auth/react";
import Container from "../components/layout/container";
import { auth, authOptions } from "./api/auth/[...nextauth]";
import db from "../lib/prismadb";

export default function ProfilePage({
  user,
}: InferGetServerSidePropsType<typeof getServerSideProps>) {
  const session = useSession();

  return (
    <Container>
      <div className="flex justify-center">
        <ul className="rounded-lg w-96">
          <li className="px-6 py-2 border-b border-gray-700 w-full">
            <b>ID: </b> {user?.id}
          </li>
          <li className="px-6 py-2 border-b border-gray-700 w-full">
            <b>Name: </b> {user?.name}
          </li>
          <li className="px-6 py-2 border-b border-gray-700 w-full">
            <b>Email: </b> {user?.email}
          </li>
        </ul>
      </div>
    </Container>
  );
}

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  const session: any = await auth(ctx.req, ctx.res);

  const user = await db.user.findFirst({
    where: {
      id: session?.user?.id,
    },
  });

  return {
    props: {
      user,
    },
  };
}
