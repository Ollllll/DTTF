/* eslint-disable import/no-anonymous-default-export */
import type { NextApiRequest, NextApiResponse } from "next";
import S3 from "aws-sdk/clients/s3";
import { unstable_getServerSession } from "next-auth";
import db from "./../../lib/prismadb";
import { auth, authOptions } from "./auth/[...nextauth]";
import { MediaType } from "@prisma/client";

export default async function (req: NextApiRequest, res: NextApiResponse<any>) {
  const session = await auth(req, res);

  if (!session) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  let s = session as any; // TODO: hack, fix this

  db.media
    .findMany({
      where: {
        ownerId: s?.user?.id,
        type: req.query.type as MediaType,
        status: req.query.onlyApproved ? "APPROVED" : undefined,
      },
      select: {
        id: true,
        name: true,
        url: true,
        key: true,
        type: true,
        status: true,
      },
    })
    .then((d) => {
      return res.status(200).json(d);
    })
    .catch((e) => {
      return res.status(500).json(e);
    });
}
