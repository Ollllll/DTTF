/* eslint-disable import/no-anonymous-default-export */
import type { NextApiRequest, NextApiResponse } from "next";
import db from "../../../lib/prismadb";
import { getServerSession, unstable_getServerSession } from "next-auth/next";
import { auth, authOptions } from "../auth/[...nextauth]";

type Data = {
  name: string;
};

export default async function (req: NextApiRequest, res: NextApiResponse) {
  const session = await auth(req, res);

  if (!session) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  } else if (req.method === "GET") {
    db.dashboard
      .findFirst({
        where: {
          id: req.query.id as string,
        },
        select: {
          id: true,
          name: true,
          cards: true,
          layout: true,
          users: true,
          isDemo: true,
        },
      })
      .then((d) => {
        res.status(200).json(d);
        return;
      })
      .catch((e) => {
        res.status(500).json(e);
        return;
      });
  } else if (req.method === "DELETE") {
    if ((session?.user as any)?.role == "DEMO") {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    db.dashboard
      .delete({
        where: {
          id: req.query.id as string,
        },
      })
      .then((d) => {
        res.status(200).json(d);
        return;
      })
      .catch((e) => {
        res.status(500).json(e);
        return;
      });
  } else if (req.method === "PUT") {
    if ((session?.user as any)?.role == "DEMO") {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }

    db.dashboard
      .update({
        where: {
          id: req.query.id as string,
        },
        data: req.body,
      })
      .then((d) => {
        res.status(200).json(d);
        return;
      })
      .catch((e) => {
        res.status(500).json(e);
        return;
      });
  } else {
    res
      .status(500)
      .json({ error: "Method not allowed. Must be GET, DELETE, or PUT" });
    return;
  }
}
