import { GetServerSideProps } from "next";
import { useSession } from "next-auth/react";
import CreateUserModal from "@/components/form/modals/CreateNewUsersModal";
import { type } from "os";
import { toast } from "react-toastify";
import Card from "../components/Card";
import Button from "../components/form/Button";
import Container from "../components/layout/container";
import Toolbar from "../components/layout/Toolbar";
import db from "../lib/prismadb";

const roles = {
  ADMIN: "Admin",
  USER: "User",
  DEMO: "Demo",
};

type Props = {
  users: any[];
};

export default function UsersPage({ users }: Props) {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <p>Loading...</p>;
  }

  if (status === "unauthenticated" || (session?.user as any).role !== "ADMIN") {
    return <p>Access Denied</p>;
  }

  const refreshUsers = () => {
    window.location.reload();
  };

  return (
    <>
      <Toolbar heading="Users">
        <CreateUserModal onUsersCreated={refreshUsers} />
      </Toolbar>
      <Container className="mt-4">
        <Card>
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>ID</th>
                <th>Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.id}</td>
                  <td className="flex">
                    <select
                      defaultValue={user.role}
                      onChange={(e) => {
                        fetch(`/api/users/${user.id}`, {
                          method: "PUT",
                          headers: {
                            "Content-Type": "application/json",
                          },
                          body: JSON.stringify({
                            role: e.target.value,
                          }),
                        })
                          .then((res) => res.json())
                          .then((data) => {
                            toast(
                              `Updated user ${user.name} to ${e.target.value}`,
                              {
                                type: "success",
                              },
                            );
                          })
                          .catch((e) => {
                            toast("Error updating user", {
                              type: "error",
                            });
                          });
                      }}
                    >
                      {Object.keys(roles).map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </Container>
    </>
  );
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const users = await db.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });

  return {
    props: {
      users,
    },
  };
};
