//import { addLogin, readLoginList } from "utils/database/loginID.db";
import { readOneBribefile } from "utils/database/bribefile.db";

import { router, protectedProcedure } from "../trpc";

export const bribesRouter = router({
  list: protectedProcedure.query(async () => {
    // test endpoint for the login check
    return {
      bribeList: await readOneBribefile(27),
    };
  }),
});
