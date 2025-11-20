/* eslint-disable import/no-anonymous-default-export */
import type { NextApiRequest, NextApiResponse } from "next";
import db from "../../../../lib/prismadb";
import { unstable_getServerSession } from "next-auth/next";
import { auth, authOptions } from "../../auth/[...nextauth]";

export default async function (req: NextApiRequest, res: NextApiResponse<any>) {
  const session = await auth(req, res);

  if (!session) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  console.log(req.query);

  if (req.method === "POST") {
    db.dashboard
      .update({
        where: {
          id: req.query.id as string,
        },
        data: {
          isDemo: (req.query.set as string) == "true" ? true : false,
        },
      })
      .then((d) => {
        console.log(d);
        res.status(200).json(d);
      })
      .catch((e) => {
        console.log(e);
        res.status(500).json(e);
      });
  }
}
