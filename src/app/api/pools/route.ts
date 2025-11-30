import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
    try {
        const pools = await prisma.pool.findMany();

        // Simulate deposit events (since we don't have real user traffic yet)
        // In a real app, this would query the Transaction table
        // Simulate dynamic transaction events
        const names = ['User_8832', 'CryptoKing', 'Newbie_01', 'Whale_99', 'Trader_X', 'Alpha_Wolf', 'Satoshi_Fan', 'Hedge_Fund_Mgr', 'Retiree_007', 'Investor_22', 'Secure_Bag'];
        const types = ['DEPOSIT', 'WITHDRAWAL', 'COMPOUND', 'REGISTER', 'KYC'];

        const transactionEvents = Array.from({ length: 8 }).map((_, i) => {
            const type = types[Math.floor(Math.random() * types.length)];
            let amount = 0;

            if (type === 'DEPOSIT') amount = Math.floor(Math.random() * 5000) + 100;
            else if (type === 'WITHDRAWAL') amount = Math.floor(Math.random() * 2000) + 50;
            else if (type === 'COMPOUND') amount = Math.floor(Math.random() * 500) + 10;
            // REGISTER and KYC have 0 amount

            return {
                id: i,
                type,
                amount,
                poolId: Math.floor(Math.random() * 3) + 1,
                name: names[Math.floor(Math.random() * names.length)]
            };
        });

        // Map pool names to institutional names
        const poolNames = {
            1: "Global Macro Alpha",
            2: "High-Frequency Forex",
            3: "DeFi Yield Arbitrage"
        };

        return NextResponse.json({
            pools: pools.map(p => ({
                id: p.id,
                name: poolNames[p.id as keyof typeof poolNames] || p.name,
                balance: Number(p.tvl), // Prisma Decimal to Number
                members: Math.floor(Math.random() * 500) + 50, // Mock members for now
                apy: Number(p.apy_daily),
                // Dynamic Daily Change: -0.89% to 4.00%
                dailyChange: (Math.random() * (4.00 - (-0.89)) + (-0.89)).toFixed(2)
            })),
            transactionEvents
        });
    } catch (error) {
        console.error('Failed to fetch pools:', error);
        return NextResponse.json({ error: 'Failed to fetch pools' }, { status: 500 });
    }
}
