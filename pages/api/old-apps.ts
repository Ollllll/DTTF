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

  let s = session as any; // TODO: hack, fix this

  if (req.method === "POST") {
    db.oldAppsOwned
      .create({
        data: {
          tag: req.body.tag,
          ownerId: s?.user?.id,
        },
      })
      .then((d) => {
        return res.status(200).json(d);
      })
      .catch((e) => {
        return res.status(500).json(e);
      });
  } else if (req.method === "GET") {
    db.oldAppsOwned
      .findMany({
        select: {
          id: true,
          tag: true,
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
