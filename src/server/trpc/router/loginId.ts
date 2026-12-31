import { addApikey } from "utils/database/apikeys.db";
import { addLogin } from "utils/database/loginID.db";
import { z } from "zod";
import { router, protectedProcedure } from "../trpc";

export const loginRouter = router({
  addUser: protectedProcedure.input(z.object({ key: z.string() })).mutation(async ({ input }) => {
    const result = await addLogin(input.key);
    return result;
  }),
  addApikey: protectedProcedure
    .input(z.object({ key: z.string() }))
    .mutation(async ({ input }) => {
      const result = await addApikey(input.key);
      return result;
    }),
});
