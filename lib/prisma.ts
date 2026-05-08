import { createRequire } from "node:module";
import type { PrismaClient as PrismaClientType } from "@prisma/client";

const require = createRequire(import.meta.url);
const { PrismaBetterSqlite3 } = require("@prisma/adapter-better-sqlite3");
const { PrismaClient } = require("@prisma/client");

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClientType };
const databaseUrl = process.env.DATABASE_URL ?? "file:./prisma/dev.db";

export const prisma =
  globalForPrisma.prisma ??
  (new PrismaClient({
    adapter: new PrismaBetterSqlite3({ url: databaseUrl }),
  }) as PrismaClientType);

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
