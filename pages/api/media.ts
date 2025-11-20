/* eslint-disable import/no-anonymous-default-export */
import type { NextApiRequest, NextApiResponse } from "next";
import { unstable_getServerSession } from "next-auth";
import db from "./../../lib/prismadb";
import { auth, authOptions } from "./auth/[...nextauth]";
import { MediaType } from "@prisma/client";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "crypto";
import { createPresignedPost } from "@aws-sdk/s3-presigned-post";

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

  const key = randomUUID();
  const fileName = req.query.file;

  const post = await createPresignedPost(client, {
    Bucket: process.env.BUCKET_NAME as string,
    Key: key,
    Fields: {
      "Content-Type": req.query.fileType as string,
    },
    Expires: 60, // seconds
    Conditions: [
      ["content-length-range", 0, 20971520], // up to 20 MB
    ],
  });

  console.log(post);

  db.media
    .create({
      data: {
        name: fileName as string,
        url: post.url,
        key: post.fields.key,
        type: req.query.type as MediaType,
        ownerId: s?.user?.id,
      },
    })
    .then((d) => {
      console.log(d);
      console.log(post);
      res.status(200).json(post);
    })
    .catch((e) => {
      console.log(e);
    });
}
