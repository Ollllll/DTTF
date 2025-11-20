import { Dashboard, User } from "@prisma/client";
import Link from "next/link";
import { useRouter } from "next/router";
import useSWR from "swr";
import Dash from "../../components/dashboard/Dash";
// import Button from "../../components/form/Button";
import { DeleteDashBoardConfirmationModal } from "@/components/form/modals/DeleteDashBoardConfirmationModal";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Trash2 } from "lucide-react";
import AddCardModal from "../../components/form/modals/AddCardModal";
import Container from "../../components/layout/container";
import Toolbar from "../../components/layout/Toolbar";
import { postFetcher } from "../../lib/fetcher";
import db from "../../lib/prismadb";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

export default function DashboardPageSingle({
  users,
  dashboards,
}: {
  users: User[];
  dashboards: Dashboard[];
}) {
  const router = useRouter();
  const { id } = router.query;

  const { data, error, mutate } = useSWR(`/api/dashboards/${id}`, fetcher);

  if (error) return <div>failed to load</div>;
  if (!data) return <div>loading...</div>;
  console.log(data);

  function deleteDashboard(id: any) {
    fetch(`/api/dashboards/${id}`, {
      method: "DELETE",
    }).then(() => {
      router.push("/dashboards");
    });
  }

  return (
    <>
      <div className="dark">
        <Toolbar
          heading={data.name}
          leftElement={
            <Link href="/dashboards">
              <Button
                variant="outline"
                size="icon"
                className="dark dark:bg-slate-900"
              >
                <ArrowLeft />
              </Button>
            </Link>
          }
        >
          <div className="flex flex-row gap-4">
            <AddCardModal onMutate={mutate} dashboardId={data.id} />
            <Button
              onClick={() => {
                postFetcher(
                  `/api/dashboards/${data.id}/demo?set=${
                    data.isDemo ? "false" : "true"
                  }`,
                  {},
                ).then(() => {
                  mutate();
                });
              }}
              className="dark:bg-blue-600 dark:border-0 dark:hover:bg-blue-700 dark:text-slate-50"
            >
              {data.isDemo ? "Remove from Demo" : "Add to Demo"}
            </Button>
            <DeleteDashBoardConfirmationModal
              button={
                <Button
                  variant="destructive"
                  // className="bg-red-500 border-0 hover:bg-red-600"
                >
                  <Trash2 />
                  Delete Dashboard
                </Button>
              }
              delete={() => {
                deleteDashboard(data.id);
              }}
            />
          </div>
        </Toolbar>
        <Container className="mt-4 h-min-screen">
          {data !== undefined && (
            <Dash users={users} onMutate={mutate} dashboard={data} />
          )}
        </Container>
      </div>
    </>
  );
}

export async function getServerSideProps() {
  let users = await db.user.findMany({
    select: {
      id: true,
      name: true,
    },
  });
  return {
    props: {
      users,
    },
  };
}
