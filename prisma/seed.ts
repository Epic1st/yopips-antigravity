import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
    const pools = [
        {
            name: 'Gold Reserve Alpha',
            description: 'Low-risk gold hedging strategy.',
            apy_daily: 0.3,
            min_deposit: 100,
            tvl: 1500000,
        },
        {
            name: 'Forex Momentum X',
            description: 'High-frequency trading on major pairs.',
            apy_daily: 0.8,
            min_deposit: 500,
            tvl: 2800000,
        },
        {
            name: 'Crypto Yield Farm',
            description: 'DeFi liquidity provision and arbitrage.',
            apy_daily: 1.2,
            min_deposit: 1000,
            tvl: 5400000,
        },
        {
            name: 'Real Estate REITs',
            description: 'Commercial property income stream.',
            apy_daily: 0.2,
            min_deposit: 2000,
            tvl: 8900000,
        },
    ]

    for (const pool of pools) {
        await prisma.pool.upsert({
            where: { id: pools.indexOf(pool) + 1 },
            update: {},
            create: pool,
        })
    }

    console.log('Seeding completed.')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
