import { readAllCronLogs } from "utils/database/cronLog.db";
import { router, protectedProcedure } from "../trpc";

export const cronlogRouter = router({
  list: protectedProcedure.query(async () => {
    return {
      entries: await readAllCronLogs(),
    };
  }),
});
