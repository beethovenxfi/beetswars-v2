import clientPromise from "./mongodb";
import type { CronLog } from "types/cronLog.raw";

const dbName = process.env.DB_NAME;

export async function readCronLogPage(
  page: number,
  pageSize: number,
  jobName?: string
): Promise<{ entries: CronLog[]; total: number; jobNames: string[] }> {
  const client = await clientPromise;
  const coll = client.db(dbName).collection<CronLog>("cronLog");
  const filter = jobName ? { jobName } : {};
  const [entries, total, jobNames] = await Promise.all([
    coll
      .find<CronLog>(filter, { projection: { _id: 0 } })
      .sort({ timestamp: -1, _id: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .toArray(),
    coll.countDocuments(filter),
    coll.distinct("jobName"),
  ]);
  return { entries, total, jobNames: jobNames.sort() };
}

export async function insertCronLog(entry: CronLog): Promise<boolean> {
  try {
    const client = await clientPromise;
    const coll = client.db(dbName).collection<CronLog>("cronLog");
    const { acknowledged } = await coll.insertOne(entry);
    return acknowledged;
  } catch (error) {
    console.error("failed insertCronLog", error);
    return false;
  }
}
