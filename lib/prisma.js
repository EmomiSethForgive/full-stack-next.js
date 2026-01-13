// lib/prisma.js - Fichier corrigé pour Prisma 7
import { PrismaClient } from '../app/generated/prisma/client' // Chemin critique
import { PrismaPg } from '@prisma/adapter-pg' // Import de l'adapter

// Créer l'adapter avec l'URL de connexion
const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL || process.env.DIRECT_URL,
})

// Créer une instance globale du client (singleton)
const globalForPrisma = global

const prisma = globalForPrisma.prisma || new PrismaClient({
    adapter, // On passe l'adapter, PAS "datasources"
})

if (process.env.NODE_ENV !== 'production') {
    globalForPrisma.prisma = prisma
}

export default prisma