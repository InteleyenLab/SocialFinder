import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as {
  prisma: any;
};

function createPrismaMock() {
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

let prismaClient: any;

try {
  prismaClient =
    globalForPrisma.prisma ??
    new PrismaClient({
      log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
    });
} catch {
  console.warn('[AI Studio] Database not connected — using mock');
  prismaClient = createPrismaMock();
}

export const prisma = prismaClient;

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
