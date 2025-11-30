"use client";

import { useState } from "react";
import { TrendingUp, Info } from "lucide-react";

interface AutoCompoundToggleProps {
    initialValue?: boolean;
    onToggle?: (enabled: boolean) => void;
}

export default function AutoCompoundToggle({ initialValue = false, onToggle }: AutoCompoundToggleProps) {
    const [enabled, setEnabled] = useState(initialValue);
    const [showInfo, setShowInfo] = useState(false);

    const handleToggle = () => {
        const newValue = !enabled;
        setEnabled(newValue);
        if (onToggle) {
            onToggle(newValue);
        }
    };

    // Sample calculation
    const initialInvestment = 10000;
    const monthlyReturn = 0.24; // 24% monthly
    const months = 12;

    const withoutCompounding = initialInvestment + (initialInvestment * monthlyReturn * months);
    const withCompounding = initialInvestment * Math.pow(1 + monthlyReturn, months);
    const difference = withCompounding - withoutCompounding;

    return (
        <div className="glass-card" style={{ padding: '25px' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <TrendingUp size={24} color="var(--color-success)" />
                    <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'white', margin: 0 }}>
                        Auto-Compounding
                    </h3>
                </div>

                {/* Toggle Switch */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                        {enabled ? 'ON' : 'OFF'}
                    </span>
                    <button
                        onClick={handleToggle}
                        style={{
                            width: '60px',
                            height: '30px',
                            borderRadius: '15px',
                            border: 'none',
                            background: enabled ? 'var(--color-success)' : '#333',
                            position: 'relative',
                            cursor: 'pointer',
                            transition: 'all 0.3s'
                        }}
                    >
                        <div
                            style={{
                                width: '24px',
                                height: '24px',
                                borderRadius: '50%',
                                background: 'white',
                                position: 'absolute',
                                top: '3px',
                                left: enabled ? '33px' : '3px',
                                transition: 'all 0.3s',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.3)'
                            }}
                        />
                    </button>
                </div>
            </div>

            {/* Description */}
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '20px', lineHeight: '1.6' }}>
                Automatically reinvest your monthly profits to maximize compound growth.
                {enabled ? ' Your returns will be reinvested each month.' : ' Profits will be available for withdrawal.'}
            </p>

            {/* Info Box */}
            <div style={{
                background: enabled ? 'rgba(14, 203, 129, 0.05)' : 'rgba(252, 213, 53, 0.05)',
                border: `1px solid ${enabled ? 'rgba(14, 203, 129, 0.2)' : 'rgba(252, 213, 53, 0.2)'}`,
                borderRadius: '8px',
                padding: '15px',
                marginBottom: '15px'
            }}>
                <div style={{ display: 'flex', alignItems: 'start', gap: '10px' }}>
                    <Info size={18} color={enabled ? 'var(--color-success)' : 'var(--color-primary)'} style={{ flexShrink: 0, marginTop: '2px' }} />
                    <div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'white', marginBottom: '8px' }}>
                            Example: $10,000 Investment @ 24% Monthly
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                            <div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginBottom: '3px' }}>
                                    Without Compounding (12 months)
                                </div>
                                <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'white', fontFamily: 'monospace' }}>
                                    ${withoutCompounding.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                </div>
                            </div>
                            <div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginBottom: '3px' }}>
                                    With Compounding (12 months)
                                </div>
                                <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: 'var(--color-success)', fontFamily: 'monospace' }}>
                                    ${withCompounding.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                                </div>
                            </div>
                        </div>
                        <div style={{
                            marginTop: '10px',
                            padding: '8px',
                            background: 'rgba(14, 203, 129, 0.1)',
                            borderRadius: '4px',
                            textAlign: 'center'
                        }}>
                            <span style={{ fontSize: '0.8rem', color: 'var(--color-success)', fontWeight: 'bold' }}>
                                📈 Extra ${difference.toLocaleString(undefined, { maximumFractionDigits: 0 })} with compounding!
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Note */}
            <p style={{ fontSize: '0.75rem', color: '#555', fontStyle: 'italic', margin: 0 }}>
                * You can change this setting anytime. Changes apply to future profits only.
            </p>
        </div>
    );
}
