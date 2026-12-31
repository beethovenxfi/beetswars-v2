import { getRoundlistNum } from "utils/api/roundlist.helper";
import { findConfigEntry, setConfigEntry } from "utils/database/config.db";
import { router, publicProcedure, protectedProcedure } from "../trpc";
import * as z from "zod";
import type { Config } from "types/config.raw";

export const roundlistRouter = router({
  list: publicProcedure.query(async () => {
    return { data: await getRoundlistNum() };
  }),
  latest: publicProcedure.query(async () => {
    const round = await findConfigEntry("latest");
    return Number(round || 0);
  }),
  setLatest: protectedProcedure
    .input(z.object({ latest: z.number() }))
    .mutation(async ({ input }) => {
      const entry: Config = { name: "latest", data: Number(input.latest) };
      const result = await setConfigEntry(entry);
      return result;
    }),
});
