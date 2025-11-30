"use client";

import { useState } from "react";
import { Calculator, TrendingUp, Zap } from "lucide-react";

export default function ROICalculatorPro() {
    const [amount, setAmount] = useState(10000);
    const [timeHorizon, setTimeHorizon] = useState(12); // months
    const [strategy, setStrategy] = useState<"SAFE" | "HIGH_YIELD">("HIGH_YIELD");
    const [reinvest, setReinvest] = useState(true);

    const monthlyRate = strategy === "SAFE" ? 0.06 : 0.24;

    // Calculate returns
    const simpleReturn = amount + (amount * monthlyRate * timeHorizon);
    const compoundReturn = amount * Math.pow(1 + monthlyRate, timeHorizon);
    const finalValue = reinvest ? compoundReturn : simpleReturn;
    const totalProfit = finalValue - amount;
    const roi = ((totalProfit / amount) * 100);

    return (
        <section style={{ padding: '80px 0', background: 'rgba(0,0,0,0.2)' }}>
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
                        <Calculator size={16} /> ADVANCED CALCULATOR
                    </div>
                    <h2 className="section-title">Calculate Your Returns</h2>
                    <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        See how much you could earn with our proven strategies
                    </p>
                </div>

                <div className="glass-card" style={{ padding: '40px', maxWidth: '900px', margin: '0 auto' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>

                        {/* Left: Controls */}
                        <div>
                            {/* Investment Amount */}
                            <div style={{ marginBottom: '30px' }}>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 'bold', color: 'white', marginBottom: '10px' }}>
                                    Investment Amount
                                </label>
                                <input
                                    type="range"
                                    min="100"
                                    max="100000"
                                    step="100"
                                    value={amount}
                                    onChange={(e) => setAmount(Number(e.target.value))}
                                    style={{ width: '100%', marginBottom: '10px', accentColor: 'var(--color-primary)' }}
                                />
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <input
                                        type="number"
                                        value={amount}
                                        onChange={(e) => setAmount(Number(e.target.value))}
                                        style={{
                                            background: 'rgba(0,0,0,0.5)',
                                            border: '1px solid var(--border-color)',
                                            color: 'white',
                                            padding: '10px',
                                            borderRadius: '4px',
                                            fontSize: '1.5rem',
                                            fontWeight: 'bold',
                                            fontFamily: 'monospace',
                                            width: '180px'
                                        }}
                                    />
                                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                                        Min: $100 | Max: $100k
                                    </span>
                                </div>
                            </div>

                            {/* Time Horizon */}
                            <div style={{ marginBottom: '30px' }}>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 'bold', color: 'white', marginBottom: '10px' }}>
                                    Time Horizon: {timeHorizon} months
                                </label>
                                <input
                                    type="range"
                                    min="1"
                                    max="36"
                                    value={timeHorizon}
                                    onChange={(e) => setTimeHorizon(Number(e.target.value))}
                                    style={{ width: '100%', accentColor: 'var(--color-success)' }}
                                />
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '5px' }}>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>1 month</span>
                                    <span style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>36 months</span>
                                </div>
                            </div>

                            {/* Strategy Selection */}
                            <div style={{ marginBottom: '30px' }}>
                                <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 'bold', color: 'white', marginBottom: '10px' }}>
                                    Strategy
                                </label>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                    <button
                                        onClick={() => setStrategy("SAFE")}
                                        style={{
                                            background: strategy === "SAFE" ? 'var(--color-success)' : 'rgba(0,0,0,0.5)',
                                            border: `1px solid ${strategy === "SAFE" ? 'var(--color-success)' : 'var(--border-color)'}`,
                                            color: strategy === "SAFE" ? '#000' : 'white',
                                            padding: '15px',
                                            borderRadius: '8px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        SAFE<br />
                                        <span style={{ fontSize: '0.8rem', fontWeight: 'normal' }}>6% Monthly</span>
                                    </button>
                                    <button
                                        onClick={() => setStrategy("HIGH_YIELD")}
                                        style={{
                                            background: strategy === "HIGH_YIELD" ? 'var(--color-danger)' : 'rgba(0,0,0,0.5)',
                                            border: `1px solid ${strategy === "HIGH_YIELD" ? 'var(--color-danger)' : 'var(--border-color)'}`,
                                            color: strategy === "HIGH_YIELD" ? '#000' : 'white',
                                            padding: '15px',
                                            borderRadius: '8px',
                                            fontWeight: 'bold',
                                            cursor: 'pointer',
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        HIGH_YIELD<br />
                                        <span style={{ fontSize: '0.8rem', fontWeight: 'normal' }}>24% Monthly</span>
                                    </button>
                                </div>
                            </div>

                            {/* Reinvest Toggle */}
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                                    <input
                                        type="checkbox"
                                        checked={reinvest}
                                        onChange={(e) => setReinvest(e.target.checked)}
                                        style={{ width: '20px', height: '20px', accentColor: 'var(--color-primary)' }}
                                    />
                                    <span style={{ fontSize: '0.9rem', color: 'white' }}>Auto-reinvest profits (compounding)</span>
                                </label>
                            </div>
                        </div>

                        {/* Right: Results */}
                        <div style={{
                            background: 'linear-gradient(135deg, rgba(252, 213, 53, 0.1) 0%, rgba(14, 203, 129, 0.1) 100%)',
                            border: '1px solid var(--border-color)',
                            borderRadius: '12px',
                            padding: '30px'
                        }}>
                            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
                                <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '10px' }}>
                                    PROJECTED VALUE AFTER {timeHorizon} MONTHS
                                </div>
                                <div style={{
                                    fontSize: '3rem',
                                    fontWeight: 'bold',
                                    color: 'var(--color-success)',
                                    fontFamily: 'monospace',
                                    marginBottom: '5px'
                                }}>
                                    ${finalValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                </div>
                                <div style={{ fontSize: '1.2rem', color: 'var(--color-primary)', fontWeight: 'bold' }}>
                                    +${totalProfit.toLocaleString(undefined, { maximumFractionDigits: 0 })} profit
                                </div>
                            </div>

                            {/* Stats Grid */}
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                                <div style={{ textAlign: 'center', padding: '15px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                                        INITIAL
                                    </div>
                                    <div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'white', fontFamily: 'monospace' }}>
                                        ${amount.toLocaleString()}
                                    </div>
                                </div>
                                <div style={{ textAlign: 'center', padding: '15px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                                        ROI
                                    </div>
                                    <div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'var(--color-success)', fontFamily: 'monospace' }}>
                                        +{roi.toFixed(0)}%
                                    </div>
                                </div>
                            </div>

                            {/* Monthly Breakdown */}
                            <div style={{
                                background: 'rgba(0,0,0,0.3)',
                                padding: '15px',
                                borderRadius: '8px',
                                marginBottom: '20px'
                            }}>
                                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '10px' }}>
                                    BREAKDOWN
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                    <span style={{ fontSize: '0.85rem', color: 'white' }}>Strategy:</span>
                                    <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: strategy === "SAFE" ? 'var(--color-success)' : 'var(--color-danger)' }}>
                                        {strategy} ({monthlyRate * 100}%)
                                    </span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
                                    <span style={{ fontSize: '0.85rem', color: 'white' }}>Compounding:</span>
                                    <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: reinvest ? 'var(--color-success)' : '#888' }}>
                                        {reinvest ? 'Enabled' : 'Disabled'}
                                    </span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ fontSize: '0.85rem', color: 'white' }}>Monthly Avg:</span>
                                    <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                                        ${(totalProfit / timeHorizon).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                    </span>
                                </div>
                            </div>

                            {/* CTA */}
                            <button
                                onClick={() => window.location.href = '/login'}
                                className="btn btn-primary"
                                style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}
                            >
                                <Zap size={18} />
                                START_INVESTING
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
