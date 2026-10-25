import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: any;
};

function createDbMock() {
  const modelHandler: ProxyHandler<any> = {
    get: (_target, method) => {
      if (method === 'then') return undefined;
      return async (args?: any) => {
        if (method === 'findMany') return [];
        if (method === 'findUnique' || method === 'findFirst') return null;
        if (method === 'create' || method === 'upsert' || method === 'update') {
          return args?.data ?? args?.create ?? {};
        }
        if (method === 'delete' || method === 'deleteMany') return { count: 0 };
        return [];
      };
    },
  };

  const clientHandler: ProxyHandler<any> = {
    get: (_target, prop) => {
      if (prop === 'then') return undefined;
      if (prop === '$connect' || prop === '$disconnect') return async () => {};
      return new Proxy({}, modelHandler);
    },
  };

  return new Proxy({}, clientHandler);
}

let dbClient: any;

try {
  dbClient =
    globalForPrisma.prisma ??
    new PrismaClient({
      log: ['error'],
    });
} catch {
  console.warn('[AI Studio] Database not connected — using mock');
  dbClient = createDbMock();
}

export const db = dbClient;

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = db;