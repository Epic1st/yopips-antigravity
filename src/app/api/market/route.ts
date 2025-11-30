import { NextResponse } from 'next/server';

import { getMarketReport } from '@/lib/market-data'; // Force rebuild

export async function GET() {
    try {
        const report = await getMarketReport();

        // Mock PnL based on "market movement" (can also be cached if needed, but random is fine for now)
        const pnl = 4250.00 + (Math.random() * 50 - 25);

        return NextResponse.json({
            goldPrice: report.gold,
            btcPrice: report.btc,
            pnl,
            logs: report.logs,
            lastUpdated: report.lastUpdated
        });

    } catch (error) {
        console.error('Market API Error:', error);
        // Fallback data if API fails
        return NextResponse.json({
            goldPrice: 2650.00,
            btcPrice: 95000.00,
            pnl: 4250.00,
            logs: ['[WARN] MARKET DATA FEED OFFLINE', '[SYS] USING CACHED RATES']
        });
    }
}
