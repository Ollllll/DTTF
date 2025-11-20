import type { NextApiRequest, NextApiResponse } from "next";
import { unstable_getServerSession } from "next-auth";
import { auth, authOptions } from "../auth/[...nextauth]";
import db from "./../../../lib/prismadb";
import bcrypt from "bcryptjs";

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const session = await auth(req, res);

  if (!session || (session?.user as any).role !== "ADMIN") {
    return res.status(401).json({ error: "Unauthorized" });
  }

  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const usersData = req.body;

    if (!Array.isArray(usersData)) {
      return res.status(400).json({ error: "Expected an array of users" });
    }

    const usersToCreate = await Promise.all(
      usersData.map(async (user: any) => {
        const { password, ...rest } = user;

        const hashedPassword = await bcrypt.hash(password, 12);
        return {
          ...rest,
          password: hashedPassword,
        };
      }),
    );

    const emails = usersToCreate.map((user) => user.email);
    const existingUsers = await db.user.findMany({
      where: {
        email: {
          in: emails,
        },
      },
    });
    if (existingUsers.length > 0) {
      const existingEmails = existingUsers.map((user) => user.email);
      return res.status(400).json({
        error: `The following emails already exist: ${existingEmails.join(", ")}`,
      });
    }

    const createdUsers = await db.user.createMany({
      data: usersToCreate,
    });

    return res.status(201).json(createdUsers);
  } catch (error: any) {
    console.error("Error creating users:", error);
    return res
      .status(500)
      .json({ error: "Error creating users", message: error.message });
  }
}
