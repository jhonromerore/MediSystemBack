// Archivo: src/config/prisma.ts
import { PrismaClient } from '@prisma/client';

// Exportamos una única instancia del cliente de Prisma
// para que toda la aplicación la reutilice.
const prisma = new PrismaClient();
export default prisma;