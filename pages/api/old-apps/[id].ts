/* eslint-disable import/no-anonymous-default-export */
import db from "../../../lib/prismadb";
import { unstable_getServerSession } from "next-auth/next";
import { auth, authOptions } from "../auth/[...nextauth]";
import { NextApiRequest, NextApiResponse } from "next";

export default async function (req: NextApiRequest, res: NextApiResponse<any>) {
  const session = await auth(req, res);

  if (!session) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method === "DELETE") {
    db.oldAppsOwned
      .delete({
        where: {
          id: req.query.id as string,
        },
      })
      .then((d) => {
        return res.status(200).json(d);
      })
      .catch((e) => {
        return res.status(500).json(e);
      });
  }
}
