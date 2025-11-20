import { Dashboard, User } from "@prisma/client";
import { unstable_getServerSession } from "next-auth";
import Link from "next/link";
import { useRouter } from "next/router";
import { GetServerSidePropsContext } from "next/types";
import { useState } from "react";
import useSWR from "swr";
import Dash from "../components/dashboard/Dash";
import AddCardModal from "../components/form/modals/AddCardModal";
import AddDashboardModal from "../components/form/modals/AddDashboardModal";
import Container from "../components/layout/container";
import Toolbar from "../components/layout/Toolbar";
import ChooseDashboardModal from "../components/modals/ChooseDashboardModal";
import Tutorial, { TutorialStep } from "../components/Tutorial";
import useModal from "../lib/hooks/useModal";
import db from "../lib/prismadb";
import { auth, authOptions } from "./api/auth/[...nextauth]";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function DashboardPage({
  users,
  dashboards,
}: {
  users: User[];
  dashboards: Dashboard[];
}) {
  const router = useRouter();
  const { data, error, mutate } = useSWR("/api/dashboards", fetcher);
  const [currentDashboard, setCurrentDashboard] = useState(0);
  let { isOpen: chooseModalIsOpen, toggle: chooseModalToggle } = useModal();

  const handleAddDashboard = () => {
    router.replace(router.asPath);
  };

  if (error) return <div>failed to load</div>;
  if (!data) return <div>loading...</div>;
  console.log(data);

  return (
    <>
      <Toolbar heading="Dashboards">
        <div className="flex flex-row gap-4">
          <AddDashboardModal onAdd={handleAddDashboard} />
        </div>
      </Toolbar>
      <Container className="mt-6">
        {/* <Tutorial
          title="Dashboards"
          description="Dashboards are the main way to view your data. You can create as many as you want, and each one can have as many cards as you want."
          requirements={[]}
          videoUrl=""
        >
          <TutorialStep iconUrl="" title="" />
        </Tutorial> */}
        <div className="grid grid-cols-2 gap-4">
          {dashboards.length === 0 && (
            <div className="text-center h-min-max flex flex-col justify-center items-center">
              <h1 className="text-4xl mb-2">No dashboards found</h1>
              <p className="text-xl mb-4">Create a dashboard to get started</p>
              <AddDashboardModal onAdd={handleAddDashboard} />
            </div>
          )}
          {dashboards.map((dashboard) => (
            <div key={dashboard.id}>
              <Link href={`/dashboards/${dashboard.id}`} passHref={true}>
                <div
                  className="
                bg-slate-800
                px-4
                py-8
                relative
              "
                  style={{
                    background: `
                    linear-gradient(to bottom, rgba(30, 41, 59, 0.8)
                    , rgba(30, 41, 59, 0.8)
                    ),
                    url(/ywa.jpeg) center center / cover no-repeat
                    `,
                  }}
                  key={dashboard.id}
                >
                  <h2
                    className="
              text-2xl
              text-white
              font-bold
              mb-1
            "
                  >
                    {dashboard.name}
                  </h2>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}

export async function getServerSideProps(ctx: GetServerSidePropsContext) {
  const session: any = await auth(ctx.req, ctx.res);
  let dashboards = await db.dashboard.findMany({
    where: {
      ownerId: session?.user?.id,
    } || {
        users: {
          some: {
            id: session?.user?.id,
          },
        },
      } || {
        isDemo: true,
      },
    select: {
      id: true,
      name: true,
    },
  });

  let users = await db.user.findMany({
    select: {
      id: true,
      name: true,
    },
  });
  return {
    props: {
      users,
      dashboards,
    },
  };
}
