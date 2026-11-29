import { PrismaClient, Prisma } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
  prismaQueryLogAttached?: boolean;
};

const slowQueryLogQueries = process.env.PRISMA_LOG_QUERIES === 'true';

/**
 * Query logging. Slow-query observability is opt-in (`PRISMA_LOG_QUERIES=true`)
 * so production stays quiet; dev still surfaces warnings.
 */
function buildClient() {
  return new PrismaClient({
    log: [
      { level: 'error', emit: 'stdout' },
      ...(process.env.NODE_ENV === 'development'
        ? ([{ level: 'warn', emit: 'stdout' }] as Prisma.LogDefinition[])
        : []),
      ...(slowQueryLogQueries ? ([{ level: 'query', emit: 'event' }] as Prisma.LogDefinition[]) : []),
    ],
  });
}

export const prisma = globalForPrisma.prisma ?? buildClient();

if (slowQueryLogQueries && !globalForPrisma.prismaQueryLogAttached) {
  globalForPrisma.prismaQueryLogAttached = true;
  // Prisma's generated types only expose `$on('query')` when the `query`
  // event is a literal in `log`; cast keeps this resilient.
  const onQuery = prisma.$on.bind(prisma) as (
    eventType: 'query',
    callback: (e: Prisma.QueryEvent) => void
  ) => void;
  onQuery('query', (e) => {
    if (e.duration > 100) {
      console.warn(`[prisma] slow query ${e.duration}ms: ${e.query}`, e.params);
    } else if (process.env.NODE_ENV !== 'production') {
      console.log(`[prisma] ${e.duration}ms ${e.query}`);
    }
  });
}

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
