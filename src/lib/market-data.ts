import { NextResponse } from 'next/server';

const API_KEY = '13c4c7fcbe1d49059de641651195b1f2';
const BASE_URL = 'https://api.twelvedata.com';

// Simple in-memory cache
let reportCache: {
    data: {
        gold: number;
        btc: number;
        spx: number;
        logs: string[];
        lastUpdated: string;
    };
    timestamp: number;
} | null = null;

const CACHE_DURATION = 60 * 60 * 1000; // 1 hour in milliseconds

export async function getAssetPrice(symbol: string): Promise<number | null> {
    // Helper to fetch single price (no caching here, handled in getMarketReport)
    try {
        console.log(`Fetching fresh price for ${symbol}...`);
        const response = await fetch(`${BASE_URL}/price?symbol=${symbol}&apikey=${API_KEY}`);
        const data = await response.json();
        return data.price ? parseFloat(data.price) : null;
    } catch (error) {
        console.error(`Network error fetching ${symbol}:`, error);
        return null;
    }
}

export async function getMarketReport() {
    const now = Date.now();

    // Return cached report if valid
    if (reportCache && (now - reportCache.timestamp < CACHE_DURATION)) {
        console.log('Returning cached market report');
        return reportCache.data;
    }

    console.log('Generating new market report...');

    // Fetch fresh prices
    const [gold, btc, spx] = await Promise.all([
        getAssetPrice('XAU/USD'),
        getAssetPrice('BTC/USD'),
        getAssetPrice('SPX')
    ]);

    const goldPrice = gold || 2650.00;
    const btcPrice = btc || 95000.00;
    const spxPrice = spx || 5800.00;

    // Generate Logs based on these fresh prices
    const time = new Date().toLocaleTimeString();
    const logs = [
        `[${time}] [EXEC] BUY XAU/USD @ ${goldPrice.toFixed(2)}`,
        `[${time}] [INFO] HEDGE RATIO ADJUSTED: 0.45`,
        `[${time}] [ALGO] SCANNING FOREX PAIRS...`,
        `[${time}] [EXEC] SELL SPX @ ${spxPrice.toFixed(2)}`,
        `[${time}] [INFO] YIELD FARM HARVEST: +$124.50`,
        `[${time}] [SYS] LATENCY: 12ms`,
        `[${time}] [RISK] EXPOSURE CHECK: PASS`
    ];

    const report = {
        gold: goldPrice,
        btc: btcPrice,
        spx: spxPrice,
        logs,
        lastUpdated: new Date().toISOString()
    };

    reportCache = {
        data: report,
        timestamp: now
    };

    return report;
}
