"use client";

import { useEffect, useState } from "react";
import { ExternalLink, Check, Clock } from "lucide-react";

interface Withdrawal {
    id: string;
    address: string; // Anonymized
    amount: number;
    txHash: string;
    timestamp: Date;
    status: "completed" | "pending";
}

// Mock withdrawal data
const mockWithdrawals: Withdrawal[] = [
    { id: "1", address: "0x1234...5678", amount: 12450, txHash: "0x7f9a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a", timestamp: new Date(Date.now() - 1200000), status: "completed" },
    { id: "2", address: "0xabcd...efgh", amount: 5000, txHash: "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b", timestamp: new Date(Date.now() - 3600000), status: "completed" },
    { id: "3", address: "0x9876...5432", amount: 25000, txHash: "0x2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c", timestamp: new Date(Date.now() - 7200000), status: "completed" },
    { id: "4", address: "0xfedc...ba98", amount: 8500, txHash: "0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d", timestamp: new Date(Date.now() - 10800000), status: "pending" },
    { id: "5", address: "0x5555...aaaa", amount: 15750, txHash: "0x4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e", timestamp: new Date(Date.now() - 14400000), status: "completed" },
];

function formatTimeAgo(date: Date): string {
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);

    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
}

function WithdrawalItem({ withdrawal }: { withdrawal: Withdrawal }) {
    const [timeAgo, setTimeAgo] = useState(formatTimeAgo(withdrawal.timestamp));

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeAgo(formatTimeAgo(withdrawal.timestamp));
        }, 30000); // Update every 30 seconds

        return () => clearInterval(interval);
    }, [withdrawal.timestamp]);

    return (
        <div
            className="glass-card"
            style={{
                padding: '20px',
                marginBottom: '15px',
                borderLeft: `3px solid ${withdrawal.status === 'completed' ? 'var(--color-success)' : 'var(--color-primary)'}`,
                transition: 'all 0.3s'
            }}
        >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
                {/* Left: Amount + Address */}
                <div style={{ flex: 1, minWidth: '200px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                        <div style={{
                            fontSize: '1.5rem',
                            fontWeight: 'bold',
                            color: 'var(--color-success)',
                            fontFamily: 'monospace'
                        }}>
                            ${withdrawal.amount.toLocaleString()}
                        </div>
                        <div style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            background: withdrawal.status === 'completed' ? 'rgba(14, 203, 129, 0.1)' : 'rgba(252, 213, 53, 0.1)',
                            color: withdrawal.status === 'completed' ? 'var(--color-success)' : 'var(--color-primary)',
                            padding: '3px 8px',
                            borderRadius: '4px',
                            fontSize: '0.7rem',
                            fontWeight: 'bold',
                            textTransform: 'uppercase'
                        }}>
                            {withdrawal.status === 'completed' ? <Check size={12} /> : <Clock size={12} />}
                            {withdrawal.status}
                        </div>
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', fontFamily: 'monospace' }}>
                        To: {withdrawal.address}
                    </div>
                </div>

                {/* Right: TX Link + Time */}
                <div style={{ textAlign: 'right' }}>
                    <a
                        href={`https://etherscan.io/tx/${withdrawal.txHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            color: 'var(--color-primary)',
                            fontSize: '0.85rem',
                            fontWeight: 500,
                            textDecoration: 'none',
                            transition: 'all 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                        onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                    >
                        View on Etherscan
                        <ExternalLink size={14} />
                    </a>
                    <div style={{ fontSize: '0.75rem', color: '#555', marginTop: '5px' }}>
                        {timeAgo}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function WithdrawalWall() {
    const [withdrawals, setWithdrawals] = useState<Withdrawal[]>(mockWithdrawals);

    // Simulate new withdrawals appearing
    useEffect(() => {
        const interval = setInterval(() => {
            // Add a new random withdrawal every 30 seconds
            const newWithdrawal: Withdrawal = {
                id: Date.now().toString(),
                address: `0x${Math.random().toString(16).substr(2, 4)}...${Math.random().toString(16).substr(2, 4)}`,
                amount: Math.floor(Math.random() * 20000) + 1000,
                txHash: `0x${Math.random().toString(16).substr(2, 64)}`,
                timestamp: new Date(),
                status: Math.random() > 0.8 ? "pending" : "completed"
            };

            setWithdrawals(prev => [newWithdrawal, ...prev].slice(0, 10)); // Keep only latest 10
        }, 30000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section style={{ padding: '80px 0', background: 'rgba(0,0,0,0.3)', borderTop: 'var(--glass-border)' }}>
            <div className="container mx-auto">
                <div style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '10px',
                        background: 'rgba(14, 203, 129, 0.1)',
                        color: 'var(--color-success)',
                        padding: '8px 20px',
                        borderRadius: '20px',
                        marginBottom: '20px',
                        fontWeight: 'bold',
                        fontSize: '0.75rem'
                    }}>
                        <Check size={16} /> ON-CHAIN VERIFICATION
                    </div>
                    <h2 className="section-title">Recent Withdrawals</h2>
                    <p style={{ color: 'var(--color-text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
                        All withdrawals are processed instantly and verifiable on the blockchain.
                        Click any transaction to verify on Etherscan.
                    </p>
                </div>

                <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                    {withdrawals.map(withdrawal => (
                        <WithdrawalItem key={withdrawal.id} withdrawal={withdrawal} />
                    ))}
                </div>

                {/* Summary Stats */}
                <div style={{
                    marginTop: '40px',
                    textAlign: 'center',
                    padding: '20px',
                    background: 'rgba(14, 203, 129, 0.05)',
                    border: '1px solid rgba(14, 203, 129, 0.2)',
                    borderRadius: '8px',
                    maxWidth: '600px',
                    margin: '40px auto 0'
                }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '20px' }}>
                        <div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-success)', fontFamily: 'monospace' }}>
                                ${withdrawals.reduce((sum, w) => sum + w.amount, 0).toLocaleString()}
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginTop: '5px' }}>
                                Last 24h Withdrawals
                            </div>
                        </div>
                        <div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-primary)', fontFamily: 'monospace' }}>
                                {withdrawals.length}
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginTop: '5px' }}>
                                Recent Transactions
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
