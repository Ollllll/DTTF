/* eslint-disable import/no-anonymous-default-export */
import type { NextApiRequest, NextApiResponse } from "next";
import S3 from "aws-sdk/clients/s3";
import { unstable_getServerSession } from "next-auth";
import db from "./../../../lib/prismadb";
import { auth, authOptions } from "../auth/[...nextauth]";
import { ApprovalStatus } from "@prisma/client";

export default async function (req: NextApiRequest, res: NextApiResponse<any>) {
  const session = await auth(req, res);

  let s = session as any; // TODO: hack, fix this

  if (!session || s?.user?.role !== "ADMIN") {
    return res.status(401).json({ error: "Unauthorized" });
  }

  db.media
    .findMany({
      where: {
        status: req.query.status as ApprovalStatus,
      },
      select: {
        id: true,
        url: true,
        key: true,
        type: true,
        status: true,
        owner: true,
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
