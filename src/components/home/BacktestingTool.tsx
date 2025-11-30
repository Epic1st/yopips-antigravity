"use client";

import { useState } from "react";
import { BarChart3 } from "lucide-react";

export default function BacktestingTool() {
    const [amount, setAmount] = useState(10000);
    const [asset, setAsset] = useState<string>("gold_xauusd");
    const [months, setMonths] = useState(6);

    // Mock historical performance data
    const assetData: Record<string, { name: string; monthlyReturns: number[]; roi: number }> = {
        gold_xauusd: {
            name: "Gold Trading (XAUUSD)",
            monthlyReturns: [24, 26, 22, 28, 25, 23, 27, 24, 26, 25, 24, 28],
            roi: 0.24
        },
        safe_1: {
            name: "Treasury Bond Alpha",
            monthlyReturns: [6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6],
            roi: 0.06
        },
        high_1: {
            name: "Forex Scalping Bot",
            monthlyReturns: [24, 22, 26, 25, 23, 24, 27, 25, 24, 26, 25, 24],
            roi: 0.24
        }
    };

    const selectedAsset = assetData[asset];
    const relevantReturns = selectedAsset.monthlyReturns.slice(0, months);

    // Calculate month-by-month value
    let currentValue = amount;
    const values = [currentValue];

    relevantReturns.forEach((returnPct) => {
        currentValue = currentValue * (1 + returnPct / 100);
        values.push(currentValue);
    });

    const finalValue = values[values.length - 1];
    const totalProfit = finalValue - amount;
    const totalROI = ((totalProfit / amount) * 100);

    // Calculate max drawdown (simplified)
    let maxValue = amount;
    let maxDrawdown = 0;
    values.forEach(val => {
        if (val > maxValue) maxValue = val;
        const drawdown = ((maxValue - val) / maxValue) * 100;
        if (drawdown > maxDrawdown) maxDrawdown = drawdown;
    });

    return (
        <section style={{ padding: '80px 0', background: 'rgba(0,0,0,0.3)', borderTop: 'var(--glass-border)' }}>
            <div className="container mx-auto">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '10px',
                        background: 'rgba(252, 213, 53, 0.1)',
                        color: 'var(--color-primary)',
                        padding: '8px 20px',
                        borderRadius: '20px',
                        marginBottom: '20px',
                        fontWeight: 'bold',
                        fontSize: '0.75rem'
                    }}>
                        <BarChart3 size={16} /> BACKTESTING SIMULATOR
                    </div>
                    <h2 className="section-title">Test Historical Performance</h2>
                    <p style={{ color: 'var(--color-text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
                        See what your returns would have been if you invested in the past
                    </p>
                </div>

                <div className="glass-card" style={{ padding: '40px', maxWidth: '1000px', margin: '0 auto' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>

                        {/* Left: Controls */}
                        <div>
                            {/* Amount Input */}
                            <div style={{ marginBottom: '30px' }}>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 'bold', color: 'white', marginBottom: '10px' }}>
                                    Investment Amount
                                </label>
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(Number(e.target.value))}
                                    style={{
                                        width: '100%',
                                        background: 'rgba(0,0,0,0.5)',
                                        border: '1px solid var(--border-color)',
                                        color: 'white',
                                        padding: '12px',
                                        borderRadius: '4px',
                                        fontSize: '1.2rem',
                                        fontFamily: 'monospace'
                                    }}
                                />
                            </div>

                            {/* Asset Selection */}
                            <div style={{ marginBottom: '30px' }}>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 'bold', color: 'white', marginBottom: '10px' }}>
                                    Strategy/Asset
                                </label>
                                <select
                                    value={asset}
                                    onChange={(e) => setAsset(e.target.value)}
                                    style={{
                                        width: '100%',
                                        background: 'rgba(0,0,0,0.5)',
                                        border: '1px solid var(--border-color)',
                                        color: 'white',
                                        padding: '12px',
                                        borderRadius: '4px',
                                        fontSize: '1rem'
                                    }}
                                >
                                    <option value="gold_xauusd">{assetData.gold_xauusd.name} (24%)</option>
                                    <option value="safe_1">{assetData.safe_1.name} (6%)</option>
                                    <option value="high_1">{assetData.high_1.name} (24%)</option>
                                </select>
                            </div>

                            {/* Time Horizon */}
                            <div style={{ marginBottom: '30px' }}>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 'bold', color: 'white', marginBottom: '10px' }}>
                                    Lookback Period: {months} months
                                </label>
                                <input
                                    type="range"
                                    min="1"
                                    max="12"
                                    value={months}
                                    onChange={(e) => setMonths(Number(e.target.value))}
                                    style={{ width: '100%', accentColor: 'var(--color-primary)' }}
                                />
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px' }}>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>1 month</span>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>12 months</span>
                                </div>
                            </div>

                            {/* Risk Metrics */}
                            <div style={{
                                background: 'rgba(0,0,0,0.3)',
                                padding: '20px',
                                borderRadius: '8px',
                                border: '1px solid var(--border-color)'
                            }}>
                                <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: 'white', marginBottom: '15px' }}>
                                    RISK METRICS
                                </div>
                                <div style={{ display: 'grid', gap: '12px' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Max Drawdown:</span>
                                        <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--color-danger)' }}>
                                            -{maxDrawdown.toFixed(1)}%
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Avg Monthly ROI:</span>
                                        <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--color-success)' }}>
                                            {selectedAsset.roi * 100}%
                                        </span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Total ROI:</span>
                                        <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                                            {totalROI.toFixed(1)}%
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right: Results */}
                        <div>
                            {/* Result Card */}
                            <div style={{
                                background: 'linear-gradient(135deg, rgba(252, 213, 53, 0.1) 0%, rgba(14, 203, 129, 0.1) 100%)',
                                border: '2px solid var(--color-primary)',
                                borderRadius: '12px',
                                padding: '30px',
                                marginBottom: '30px',
                                textAlign: 'center'
                            }}>
                                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '10px' }}>
                                    IF YOU INVESTED {months} MONTHS AGO
                                </div>
                                <div style={{
                                    fontSize: '3rem',
                                    fontWeight: 'bold',
                                    color: 'var(--color-success)',
                                    fontFamily: 'monospace',
                                    marginBottom: '10px'
                                }}>
                                    ${finalValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                </div>
                                <div style={{ fontSize: '1.2rem', color: 'var(--color-primary)', fontWeight: 'bold' }}>
                                    +${totalProfit.toLocaleString(undefined, { maximumFractionDigits: 0 })} profit
                                </div>
                            </div>

                            {/* Simple Bar Chart */}
                            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'white', marginBottom: '20px' }}>
                                    GROWTH OVER TIME
                                </div>
                                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '120px' }}>
                                    {values.map((val, idx) => {
                                        const height = ((val - amount) / amount) * 100 + 50; // Scale height
                                        const maxHeight = Math.max(...values.map(v => ((v - amount) / amount) * 100 + 50));
                                        const normalizedHeight = (height / maxHeight) * 100;

                                        return (
                                            <div
                                                key={idx}
                                                style={{
                                                    flex: 1,
                                                    background: 'var(--color-primary)',
                                                    height: `${normalizedHeight}% `,
                                                    borderRadius: '4px 4px 0 0',
                                                    position: 'relative',
                                                    transition: 'all 0.3s'
                                                }}
                                                title={`Month ${idx}: $${val.toLocaleString(undefined, { maximumFractionDigits: 0 })} `}
                                            />
                                        );
                                    })}
                                </div>
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    marginTop: '10px',
                                    fontSize: '0.75rem',
                                    color: 'var(--color-text-secondary)'
                                }}>
                                    <span>Start</span>
                                    <span>Now</span>
                                </div>
                            </div>

                            {/* Note */}
                            <div style={{
                                marginTop: '20px',
                                padding: '15px',
                                background: 'rgba(252, 213, 53, 0.05)',
                                border: '1px solid rgba(252, 213, 53, 0.2)',
                                borderRadius: '8px',
                                fontSize: '0.8rem',
                                color: 'var(--color-text-secondary)',
                                fontStyle: 'italic'
                            }}>
                                ⚠️ Past performance does not guarantee future results. This is a simulation based on historical data.
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
