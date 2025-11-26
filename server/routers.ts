import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import { getCourses, getCourseById, getServices, getServiceById, getTradingStrategies, getTradingStrategyById } from "./db";

export const appRouter = router({
    // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  courses: router({
    list: publicProcedure.query(async () => {
      return getCourses();
    }),
    getById: publicProcedure.input((input: unknown) => {
      const id = (input as { id: number }).id;
      if (typeof id !== 'number') throw new Error('Invalid course ID');
      return { id };
    }).query(async ({ input }) => {
      return getCourseById(input.id);
    }),
  }),

  services: router({
    list: publicProcedure.query(async () => {
      return getServices();
    }),
    getById: publicProcedure.input((input: unknown) => {
      const id = (input as { id: number }).id;
      if (typeof id !== 'number') throw new Error('Invalid service ID');
      return { id };
    }).query(async ({ input }) => {
      return getServiceById(input.id);
    }),
  }),

  strategies: router({
    list: publicProcedure.query(async () => {
      return getTradingStrategies();
    }),
    getById: publicProcedure.input((input: unknown) => {
      const id = (input as { id: number }).id;
      if (typeof id !== 'number') throw new Error('Invalid strategy ID');
      return { id };
    }).query(async ({ input }) => {
      return getTradingStrategyById(input.id);
    }),
  }),
});

export type AppRouter = typeof appRouter;
