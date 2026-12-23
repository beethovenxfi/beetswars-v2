import type { NextApiRequest, NextApiResponse } from "next";
import type { Config } from "types/config.raw";
import { readApiKeyList } from "utils/database/apikeys.db";
import { setConfigEntry } from "utils/database/config.db";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(501).send("not implemented");
  // check api-key
  const key = req.headers["x-api-key"];
  const apikey = typeof key === "string" ? key : "";
  const apikeyList = await readApiKeyList();
  if (!apikeyList.includes(apikey)) return res.status(403).send("not allowed");
  // get round from path
  const {
    query: { round },
  } = req;
  if (typeof round !== "string") return res.status(422).send("Parameter error");
  // write to db
  const entry: Config = { name: "latest", data: Number(round) };
  const result = await setConfigEntry(entry);
  if (!result) return res.status(500).send("could not write to database");
  res.status(201).send("key set successfully");
}
