import { router, publicProcedure, protectedProcedure } from "../trpc";
import * as z from "zod";
import { insertPoolentries, readRoundPoolentries } from "utils/database/votablePools.db";
import { VotablePool } from "types/votablePools.raw";
import { initialInsertFromSnapshot } from "utils/api/votablePools.helper";

export const votepoolsRouter = router({
  list: publicProcedure.input(z.object({ round: z.number() })).query(async ({ input }) => {
    return { pools: await readRoundPoolentries(input?.round ?? 0) };
  }),
  insert: protectedProcedure.input(VotablePool.array()).mutation(async ({ input }) => {
    const result = await insertPoolentries(input);
    return result;
  }),
  init: protectedProcedure.input(z.number()).mutation(async ({ input }) => {
    const result = await initialInsertFromSnapshot(input);
    return result;
  }),
});
