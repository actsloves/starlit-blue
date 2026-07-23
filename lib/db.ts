import { PrismaClient } from "@prisma/client";

// HMR로 모듈이 매번 재평가되는 개발 환경에서 커넥션 고갈을 막기 위한 전역 싱글턴.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const db =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
