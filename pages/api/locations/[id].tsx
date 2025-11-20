/* eslint-disable import/no-anonymous-default-export */
import type { NextApiRequest, NextApiResponse } from "next";
import db from "../../../lib/prismadb";
import { unstable_getServerSession } from "next-auth/next";
import { auth, authOptions } from "../auth/[...nextauth]";

type Data = {
  name: string;
};

export default async function (req: NextApiRequest, res: NextApiResponse<any>) {
  const session = await auth(req, res);

  if (!session) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  console.log(req.query);

  if (req.method === "DELETE") {
    db.location
      .delete({
        where: {
          id: req.query.id as string,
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
  } else if (req.method === "PUT") {
    db.location
      .update({
        where: {
          id: req.query.id as string,
        },
        data: {
          name: req.body.name,
          contactPerson: req.body.contactPerson,
          address: req.body.address,
          imageUrl: req.body.imageUrl,
          locationImageUrl: req.body.locationImageUrl,
          matterport: req.body.matterport,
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
