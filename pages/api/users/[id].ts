/* eslint-disable import/no-anonymous-default-export */
import type { NextApiRequest, NextApiResponse } from "next";
import { unstable_getServerSession } from "next-auth";
import { auth, authOptions } from "../auth/[...nextauth]";
import db from "./../../../lib/prismadb";

export default async function (req: NextApiRequest, res: NextApiResponse<any>) {
  const session = await auth(req, res);

  if (!session) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method === "DELETE") {
    const { id } = req.query;
    const user = await db.user.delete({
      where: { id: id as string },
    });
    return res.status(200).json(user);
  } else if (req.method === "PUT") {
    const { id } = req.query;
    const user = await db.user.update({
      where: { id: id as string },
      data: req.body,
    });
    return res.status(200).json(user);
  }
}
