import type { NextApiRequest, NextApiResponse } from "next";
import { unstable_getServerSession } from "next-auth/next";
import Timeout from "../../../../lib/timeout";
import { auth, authOptions } from "../../auth/[...nextauth]";

// eslint-disable-next-line import/no-anonymous-default-export
export default async function (req: NextApiRequest, res: NextApiResponse<any>) {
  const session = await auth(req, res);

  if (!session) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const isGetOperation = req.query.slug?.toString().search("Get")! > -1;

  if ((session?.user as any)?.role == "DEMO" && !isGetOperation) {
    return res
      .status(401)
      .json({ error: "This feature is not included in the Demo Version" });
  }

  const slug: string[] = req.query.slug as string[];
  if (!slug || slug.length <= 1) {
    return res.status(404).json({ error: "Not Found" });
  }
  let params = req.query as any;

  delete params.slug;
  params.user = "admin"; // TODO: this will be username

  const url = new URL(
    `${process.env.DIGITALTWINSERVICE_URL}/api/${slug.join("/")}`,
  );

  Object.keys(params).forEach((key) =>
    url.searchParams.append(key, params[key]),
  );

  const requestHeaders: HeadersInit = new Headers();
  requestHeaders.append("Content-Type", "application/json");
  requestHeaders.append("X-API-KEY", process.env.DIGITALTWINSERVICE_KEY!);
  try {
    const response = await fetch(url, {
      method: req.method,
      headers: requestHeaders,
      signal: Timeout(10).signal,
    });

    const data = await response.json();
    res.status(response.status).json(data);
  } catch (e) {
    res.status(500).json({ error: e });
  }
}
