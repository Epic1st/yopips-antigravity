"use client";

import { Shield, Zap, TrendingUp, DollarSign, Clock, CheckCircle, X } from "lucide-react";

export default function StrategyComparison() {
    const comparisonData = [
        {
            feature: "Monthly ROI",
            safe: "6% Fixed",
            highYield: "24% Average",
            safeGood: false,
            icon: <TrendingUp size={18} />
        },
        {
            feature: "Risk Level",
            safe: "Low",
            highYield: "High",
            safeGood: true,
            icon: <Shield size={18} />
        },
        {
            feature: "Min Investment",
            safe: "$100",
            highYield: "$100",
            safeGood: null,
            icon: <DollarSign size={18} />
        },
        {
            feature: "Withdrawal Time",
            safe: "Instant",
            highYield: "Instant",
            safeGood: null,
            icon: <Clock size={18} />
        },
        {
            feature: "Volatility",
            safe: "Minimal",
            highYield: "Moderate",
            safeGood: true,
            icon: null
        },
        {
            feature: "Best For",
            safe: "Conservative Investors",
            highYield: "Growth Focused",
            safeGood: null,
            icon: null
        }
    ];

    const exampleResults = {
        investment: 10000,
        months: 12,
        safe: {
            simple: 10000 + (10000 * 0.06 * 12), // $17,200
            compound: 10000 * Math.pow(1.06, 12) // $20,122
        },
        highYield: {
            simple: 10000 + (10000 * 0.24 * 12), // $38,800
            compound: 10000 * Math.pow(1.24, 12) // $138,923
        }
    };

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
                        <Zap size={16} /> STRATEGY COMPARISON
                    </div>
                    <h2 className="section-title">Safe vs High Yield</h2>
                    <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        Choose the strategy that matches your risk tolerance and financial goals
                    </p>
                </div>

                {/* Comparison Table */}
                <div className="glass-card" style={{ padding: '0', maxWidth: '900px', margin: '0 auto 40px', overflow: 'hidden' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ background: 'rgba(0,0,0,0.3)' }}>
                                <th style={{ padding: '20px', textAlign: 'left', color: 'white', fontWeight: 'bold', fontSize: '0.9rem' }}>
                                    FEATURE
                                </th>
                                <th style={{ padding: '20px', textAlign: 'center', color: 'var(--color-success)', fontWeight: 'bold', fontSize: '0.9rem', borderLeft: '1px solid var(--border-color)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                        <Shield size={20} />
                                        SAFE (6%)
                                    </div>
                                </th>
                                <th style={{ padding: '20px', textAlign: 'center', color: 'var(--color-danger)', fontWeight: 'bold', fontSize: '0.9rem', borderLeft: '1px solid var(--border-color)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                        <Zap size={20} />
                                        HIGH YIELD (24%)
                                    </div>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {comparisonData.map((row, idx) => (
                                <tr
                                    key={idx}
                                    style={{
                                        borderTop: '1px solid var(--border-color)',
                                        transition: 'all 0.2s'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                                >
                                    <td style={{ padding: '20px', color: 'white', fontSize: '0.9rem' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            {row.icon && <span style={{ color: 'var(--color-primary)' }}>{row.icon}</span>}
                                            <span style={{ fontWeight: 500 }}>{row.feature}</span>
                                        </div>
                                    </td>
                                    <td style={{
                                        padding: '20px',
                                        textAlign: 'center',
                                        borderLeft: '1px solid var(--border-color)',
                                        background: row.safeGood === true ? 'rgba(14, 203, 129, 0.05)' : 'transparent'
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                            {row.safeGood === true && <CheckCircle size={16} color="var(--color-success)" />}
                                            {row.safeGood === false && <X size={16} color="#888" />}
                                            <span style={{
                                                color: row.safeGood === true ? 'var(--color-success)' : 'white',
                                                fontWeight: row.safeGood !== null ? 'bold' : 'normal',
                                                fontSize: '0.9rem'
                                            }}>
                                                {row.safe}
                                            </span>
                                        </div>
                                    </td>
                                    <td style={{
                                        padding: '20px',
                                        textAlign: 'center',
                                        borderLeft: '1px solid var(--border-color)',
                                        background: row.safeGood === false ? 'rgba(252, 213, 53, 0.05)' : 'transparent'
                                    }}>
                                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                            {row.safeGood === false && <CheckCircle size={16} color="var(--color-primary)" />}
                                            {row.safeGood === true && <X size={16} color="#888" />}
                                            <span style={{
                                                color: row.safeGood === false ? 'var(--color-primary)' : 'white',
                                                fontWeight: row.safeGood !== null ? 'bold' : 'normal',
                                                fontSize: '0.9rem'
                                            }}>
                                                {row.highYield}
                                            </span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Example Projections */}
                <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white', textAlign: 'center', marginBottom: '30px' }}>
                        Example: $10,000 Investment for 12 Months
                    </h3>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                        {/* Safe Strategy Result */}
                        <div className="glass-card" style={{ padding: '30px', border: '2px solid var(--color-success)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                                <Shield size={24} color="var(--color-success)" />
                                <h4 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--color-success)', margin: 0 }}>
                                    SAFE Strategy
                                </h4>
                            </div>

                            <div style={{ marginBottom: '15px' }}>
                                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                                    With Compounding
                                </div>
                                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'white', fontFamily: 'monospace' }}>
                                    ${exampleResults.safe.compound.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                </div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--color-success)' }}>
                                    +${(exampleResults.safe.compound - exampleResults.investment).toLocaleString(undefined, { maximumFractionDigits: 0 })} profit
                                </div>
                            </div>

                            <div style={{ padding: '15px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                                    Without Compounding
                                </div>
                                <div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'white', fontFamily: 'monospace' }}>
                                    ${exampleResults.safe.simple.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                </div>
                            </div>
                        </div>

                        {/* High Yield Result */}
                        <div className="glass-card" style={{ padding: '30px', border: '2px solid var(--color-danger)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                                <Zap size={24} color="var(--color-danger)" />
                                <h4 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--color-danger)', margin: 0 }}>
                                    HIGH YIELD Strategy
                                </h4>
                            </div>

                            <div style={{ marginBottom: '15px' }}>
                                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                                    With Compounding
                                </div>
                                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'white', fontFamily: 'monospace' }}>
                                    ${exampleResults.highYield.compound.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                </div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--color-primary)' }}>
                                    +${(exampleResults.highYield.compound - exampleResults.investment).toLocaleString(undefined, { maximumFractionDigits: 0 })} profit
                                </div>
                            </div>

                            <div style={{ padding: '15px', background: 'rgba(0,0,0,0.3)', borderRadius: '8px' }}>
                                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                                    Without Compounding
                                </div>
                                <div style={{ fontSize: '1.3rem', fontWeight: 'bold', color: 'white', fontFamily: 'monospace' }}>
                                    ${exampleResults.highYield.simple.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom CTA */}
                    <div style={{ textAlign: 'center', marginTop: '40px' }}>
                        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '20px' }}>
                            Not sure which strategy is right for you? Talk to our team.
                        </p>
                        <button
                            onClick={() => window.location.href = '/login'}
                            className="btn btn-primary"
                            style={{ fontSize: '1.1rem', padding: '15px 40px' }}
                        >
                            EXPLORE_STRATEGIES
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
