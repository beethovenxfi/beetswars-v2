import { readCronLogPage } from "utils/database/cronLog.db";
import { z } from "zod";
import { router, protectedProcedure } from "../trpc";

const PAGE_SIZE = 100;

export const cronlogRouter = router({
  list: protectedProcedure
    .input(z.object({ page: z.number().int().min(1), jobName: z.string().optional() }))
    .query(async ({ input }) => {
      const { entries, total, jobNames } = await readCronLogPage(
        input.page,
        PAGE_SIZE,
        input.jobName
      );
      return { entries, total, jobNames, pageCount: Math.max(1, Math.ceil(total / PAGE_SIZE)) };
    }),
});
