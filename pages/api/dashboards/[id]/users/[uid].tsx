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

  if (req.method === "DELETE") {
    if ((session?.user as any)?.role == "DEMO") {
      return res.status(401).json({ error: "Unauthorized" });
    }

    db.dashboardUser
      .delete({
        where: {
          id: req.query.uid as string,
        },
      })
      .then((d) => {
        return res.status(200).json(d);
      })
      .catch((e) => {
        console.log(e);
        return res.status(500).json(e);
      });
  }
}
