/* eslint-disable import/no-anonymous-default-export */
import type { NextApiRequest, NextApiResponse } from "next";
import db from "./../../../../../lib/prismadb";
import { unstable_getServerSession } from "next-auth/next";
import { auth, authOptions } from "../../../auth/[...nextauth]";

type Data = {
  name: string;
};

export default async function (req: NextApiRequest, res: NextApiResponse<any>) {
  const session = await auth(req, res);

  if (!session) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method === "PUT") {
    if ((session?.user as any)?.role == "DEMO") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    db.dashboardCard
      .update({
        where: {
          id: req.query.cid as string,
        },
        data: req.body,
      })
      .then((d) => {
        return res.status(200).json(d);
      })
      .catch((e) => {
        return res.status(500).json(e);
      });
  } else if (req.method === "DELETE") {
    if ((session?.user as any)?.role == "DEMO") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    db.dashboardCard
      .delete({
        where: {
          id: req.query.cid as string,
        },
      })
      .then((d) => {
        return res.status(200).json(d);
      })
      .catch((e) => {
        return res.status(500).json(e);
      });
  } else
    return res
      .status(500)
      .json({ error: "Method not allowed. Must be PUT or DELETE" });
}
