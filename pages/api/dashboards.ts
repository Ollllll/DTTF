/* eslint-disable import/no-anonymous-default-export */
import type { NextApiRequest, NextApiResponse } from "next";
import { unstable_getServerSession } from "next-auth/next";
import db from "./../../lib/prismadb";
import { auth, authOptions } from "./auth/[...nextauth]";

// TODO specify response datatype
export default async function (req: NextApiRequest, res: NextApiResponse<any>) {
  const session = await auth(req, res);

  if (!session) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method === "POST") {
    if ((session?.user as any)?.role == "DEMO") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    db.dashboard
      .create({
        data: {
          name: req.body.name,
          ownerId: req.body.ownerId,
        },
      })
      .then((d) => {
        return res.status(200).json(d);
      })
      .catch((e) => {
        return res.status(500).json(e);
      });
  } else if (req.method === "GET") {
    let s = session as any; // TODO: hack, fix this

    if (req.query.editOverview) {
      console.log("editOverview");
      db.dashboard
        .findMany({
          where: {
            ownerId: s?.user?.id,
          } || {
            users: {
              some: {
                userId: s?.user?.id,
                role: "EDITOR",
              },
            },
          },
          select: {
            id: true,
            name: true,
          },
        })
        .then((d) => {
          console.log(d);
          return res.status(200).json(d);
        })
        .catch((e) => {
          console.error(e);
          return res.status(500).json(e);
        });
    } else {
      db.dashboard
        .findMany({
          where: {
            ownerId: s?.user?.id,
          } || {
              users: {
                userId: s?.user?.id,
              },
            } || {
              isDemo: true,
            },
          select: {
            id: true,
            name: true,
            cards: {
              select: {
                name: true,
                id: true,
                data: true,
                gridArea: true,
              },
            },
            users: {
              select: {
                id: true,
                user: {
                  select: {
                    id: true,
                    name: true,
                    email: true,
                  },
                },
              },
            },
          },
        })
        .then((d) => {
          console.log(d);
          return res.status(200).json(d);
        })
        .catch((e) => {
          return res.status(500).json(e);
        });
    }
  } else
    return res
      .status(500)
      .json({ error: "Method not allowed. Must be POST or GET" });
}
