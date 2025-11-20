/* eslint-disable import/no-anonymous-default-export */
import type { NextApiRequest, NextApiResponse } from "next";
import S3 from "aws-sdk/clients/s3";
import { unstable_getServerSession } from "next-auth";
import db from "./../../../lib/prismadb";
import { auth, authOptions } from "../auth/[...nextauth]";
import {
  DeleteObjectCommand,
  GetObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export default async function (req: NextApiRequest, res: NextApiResponse<any>) {
  const session = await auth(req, res);

  if (!session) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  let s = session as any; // TODO: hack, fix this

  const client =
    process.env.NODE_ENV == "development"
      ? new S3Client({
          credentials: {
            accessKeyId: `${process.env.S3_ACCESS_KEY_ID}`,
            secretAccessKey: `${process.env.S3_SECRET_ACCESS_KEY}`,
          },
          forcePathStyle: true,
          endpoint: "http://localhost:4566",
          region: "eu-central-1",
        })
      : new S3Client({
          credentials: {
            accessKeyId: `${process.env.S3_ACCESS_KEY_ID}`,
            secretAccessKey: `${process.env.S3_SECRET_ACCESS_KEY}`,
          },
          region: `${process.env.S3_REGION}`,
        });

  if (req.method === "GET") {
    const media = await db.media.findFirst({
      where: {
        key: req.query.id as string,
        // ownerId: s.user.id, // TODO: fix this
      },
    });

    if (!media || (s.user.role !== "ADMIN" && media.status !== "APPROVED")) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const command = new GetObjectCommand({
      Bucket: process.env.BUCKET_NAME,
      Key: req.query.id as string,
    });

    try {
      //@ts-ignore TODO: fix this
      const url = await getSignedUrl(client, command, { expiresIn: 60 });
      console.log(url);
      return res.redirect(url);
    } catch (err) {
      console.error(err);
    }
  } else if (req.method === "DELETE") {
    const media = await db.media.findFirst({
      where: {
        id: req.query.id as string,
      },
    });

    const del = await db.media.delete({
      where: {
        id: req.query.id as string,
      },
    });

    const command = new DeleteObjectCommand({
      Bucket: process.env.BUCKET_NAME,
      Key: req.query.id as string,
    });

    try {
      const r = await client.send(command);
      console.log(r);
      return res.status(200).json(del);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }
}
