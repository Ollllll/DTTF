import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserMinus, UserPlus } from "lucide-react";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";
import { deleteFetcher, postFetcher } from "../../lib/fetcher";
import DraggableDashboardGrid from "./DraggableDashboardGrid";

type Props = {
  dashboard: any;
  onMutate: () => void;
  editMode?: boolean;
  users?: any;
};

const GridTest = dynamic(() => import("./DraggableDashboardGrid"), {
  ssr: false,
});

export default function Dash({
  dashboard,
  onMutate,
  editMode = true,
  users = [],
}: Props) {
  const router = useRouter();

  console.log(dashboard.cards);

  const layout = [
    { i: "a", x: 0, y: 0, w: 1, h: 2, static: true },
    { i: "b", x: 1, y: 0, w: 3, h: 2, minW: 2, maxW: 4 },
    { i: "c", x: 4, y: 0, w: 1, h: 2 },
  ];

  return (
    <div key={dashboard.id}>
      <Tabs defaultValue="overview" className="">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
        </TabsList>
        <TabsContent value="overview">
          <DraggableDashboardGrid
            dashboard={dashboard}
            onMutate={onMutate}
            editMode={editMode}
          />
        </TabsContent>
        <TabsContent value="users">
          {editMode ? (
            <>
              <>
                <h2 className="text-lg font-bold">Dashboard Users</h2>
                <table>
                  <tr>
                    <th>Username</th>
                    <th align="center">Actions</th>
                  </tr>
                  {users.map((user: any) => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td align="center">
                        <Button
                          variant="secondary"
                          onClick={
                            dashboard.users.find((u: any) => u.id === user.id)
                              ? () => {
                                  deleteFetcher(
                                    `/api/dashboards/${dashboard.id}/users/${user.id}`,
                                  ).then(() => {
                                    onMutate();
                                  });
                                }
                              : () => {
                                  postFetcher(
                                    `/api/dashboards/${dashboard.id}/users`,
                                    {
                                      userId: user.id,
                                    },
                                  ).then(() => {
                                    onMutate();
                                  });
                                }
                          }
                        >
                          {dashboard.users.find(
                            (u: any) => u.id === user.id,
                          ) ? (
                            <>
                              <UserMinus className="mr-2 h-4 w-4" /> Remove
                            </>
                          ) : (
                            <>
                              <UserPlus className="h-4 w-4" /> Add
                            </>
                          )}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </table>
              </>
            </>
          ) : null}
        </TabsContent>
      </Tabs>
    </div>
  );
}
