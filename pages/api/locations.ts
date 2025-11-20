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
    console.log(req.body);

    db.location
      .create({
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
        req.body.dashboards.forEach((dashboard: any) => {
          db.locationDashboards
            .create({
              data: {
                location: {
                  connect: {
                    id: d.id,
                  },
                },
                dashboard: {
                  connect: {
                    id: dashboard,
                  },
                },
              },
            })
            .then((d) => {
              console.log(d);
            })
            .catch((e) => {
              console.log(e);
            });
        });
        return res.status(200).json(d);
      })
      .catch((e) => {
        console.log(e);
        return res.status(500).json(e);
      });
  }
}
