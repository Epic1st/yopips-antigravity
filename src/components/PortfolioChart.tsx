"use client";

import { useState, useEffect } from "react";
import { PieChart as PieChartIcon } from "lucide-react";

interface PortfolioChartProps {
    investments: Array<{
        assetName: string;
        amount: number;
        color: string;
    }>;
}

export default function PortfolioChart({ investments }: PortfolioChartProps) {
    const [animated, setAnimated] = useState(false);

    useEffect(() => {
        // Trigger animation after component mounts
        setTimeout(() => setAnimated(true), 100);
    }, []);

    const total = investments.reduce((sum, inv) => sum + inv.amount, 0);

    // Calculate percentages and cumulative angles
    const segments = investments.reduce((acc, inv) => {
        const percentage = (inv.amount / total) * 100;
        const angle = (percentage / 100) * 360;
        const startAngle = acc.length > 0 ? acc[acc.length - 1].endAngle : 0;

        acc.push({
            ...inv,
            percentage,
            startAngle,
            endAngle: startAngle + angle
        });

        return acc;
    }, [] as Array<typeof investments[0] & { percentage: number; startAngle: number; endAngle: number }>);

    // Create simple animated bars instead of complex pie chart
    return (
        <div className="glass-card" style={{ padding: '30px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
                <PieChartIcon size={24} color="var(--color-primary)" />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'white', margin: 0 }}>
                    Portfolio Composition
                </h3>
            </div>

            {/* Total */}
            <div style={{
                textAlign: 'center',
                marginBottom: '30px',
                padding: '20px',
                background: 'rgba(0,0,0,0.3)',
                borderRadius: '8px'
            }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginBottom: '5px' }}>
                    TOTAL PORTFOLIO VALUE
                </div>
                <div style={{ fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--color-primary)', fontFamily: 'monospace' }}>
                    ${total.toLocaleString()}
                </div>
            </div>

            {/* Asset Breakdown with Animated Bars */}
            <div style={{ marginBottom: '20px' }}>
                {segments.map((segment, idx) => (
                    <div key={idx} style={{ marginBottom: '20px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{
                                    width: '12px',
                                    height: '12px',
                                    borderRadius: '50%',
                                    background: segment.color
                                }} />
                                <span style={{ fontSize: '0.9rem', color: 'white', fontWeight: 500 }}>
                                    {segment.assetName}
                                </span>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'white', fontFamily: 'monospace' }}>
                                    ${segment.amount.toLocaleString()}
                                </div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                                    {segment.percentage.toFixed(1)}%
                                </div>
                            </div>
                        </div>

                        {/* Animated Progress Bar */}
                        <div style={{
                            width: '100%',
                            height: '8px',
                            background: 'rgba(0,0,0,0.3)',
                            borderRadius: '4px',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                width: animated ? `${segment.percentage}%` : '0%',
                                height: '100%',
                                background: segment.color,
                                borderRadius: '4px',
                                transition: 'width 1s ease-out',
                                transitionDelay: `${idx * 0.1}s`
                            }} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Legend/Note */}
            <div style={{
                fontSize: '0.75rem',
                color: 'var(--color-text-secondary)',
                textAlign: 'center',
                marginTop: '20px',
                padding: '10px',
                background: 'rgba(0,0,0,0.2)',
                borderRadius: '4px'
            }}>
                📊 Diversify across multiple assets to manage risk
            </div>
        </div>
    );
}
