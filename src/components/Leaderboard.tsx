"use client";

import { Trophy, TrendingUp } from "lucide-react";

interface Leader {
    rank: number;
    username: string;
    totalInvested: number;
    totalProfit: number;
    roi: number;
}

const mockLeaders: Leader[] = [
    { rank: 1, username: "Crypto_King_2024", totalInvested: 150000, totalProfit: 98500, roi: 65.7 },
    { rank: 2, username: "Diamond_Hands_Pro", totalInvested: 125000, totalProfit: 76250, roi: 61.0 },
    { rank: 3, username: "Gold_Trader_555", totalInvested: 100000, totalProfit: 58000, roi: 58.0 },
    { rank: 4, username: "Whale_Investor", totalInvested: 200000, totalProfit: 112000, roi: 56.0 },
    { rank: 5, username: "Smart_Money_88", totalInvested: 80000, totalProfit: 43200, roi: 54.0 },
    { rank: 6, username: "Passive_Income_X", totalInvested: 60000, totalProfit: 30600, roi: 51.0 },
    { rank: 7, username: "AI_Trader_9000", totalInvested: 75000, totalProfit: 37500, roi: 50.0 },
    { rank: 8, username: "Compound_Master", totalInvested: 50000, totalProfit: 24000, roi: 48.0 },
    { rank: 9, username: "HODL_Forever", totalInvested: 45000, totalProfit: 21150, roi: 47.0 },
    { rank: 10, username: "Moon_Shooter", totalInvested: 55000, totalProfit: 25300, roi: 46.0 }
];

export default function Leaderboard() {
    return (
        <div className="glass-card" style={{ padding: '30px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
                <Trophy size={24} color="var(--color-primary)" />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'white', margin: 0 }}>
                    Top Performers
                </h3>
            </div>

            {/* Leaderboard Table */}
            <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                            <th style={{ padding: '12px 8px', textAlign: 'left', fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontWeight: 'bold' }}>RANK</th>
                            <th style={{ padding: '12px 8px', textAlign: 'left', fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontWeight: 'bold' }}>INVESTOR</th>
                            <th style={{ padding: '12px 8px', textAlign: 'right', fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontWeight: 'bold' }}>INVESTED</th>
                            <th style={{ padding: '12px 8px', textAlign: 'right', fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontWeight: 'bold' }}>PROFIT</th>
                            <th style={{ padding: '12px 8px', textAlign: 'right', fontSize: '0.75rem', color: 'var(--color-text-secondary)', fontWeight: 'bold' }}>ROI</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockLeaders.map((leader) => (
                            <tr
                                key={leader.rank}
                                style={{
                                    borderBottom: '1px solid rgba(255,255,255,0.05)',
                                    transition: 'all 0.2s'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}
                                onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                            >
                                {/* Rank */}
                                <td style={{ padding: '15px 8px' }}>
                                    <div style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        width: '32px',
                                        height: '32px',
                                        borderRadius: '50%',
                                        background: leader.rank <= 3
                                            ? (leader.rank === 1 ? 'linear-gradient(135deg, #FFD700, #FFA500)'
                                                : leader.rank === 2 ? 'linear-gradient(135deg, #C0C0C0, #A8A8A8)'
                                                    : 'linear-gradient(135deg, #CD7F32, #8B4513)')
                                            : 'rgba(0,0,0,0.3)',
                                        color: leader.rank <= 3 ? '#000' : 'white',
                                        fontWeight: 'bold',
                                        fontSize: '0.9rem'
                                    }}>
                                        {leader.rank}
                                    </div>
                                </td>

                                {/* Username */}
                                <td style={{ padding: '15px 8px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        {leader.rank <= 3 && (
                                            <Trophy
                                                size={16}
                                                color={leader.rank === 1 ? '#FFD700' : leader.rank === 2 ? '#C0C0C0' : '#CD7F32'}
                                            />
                                        )}
                                        <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'white' }}>
                                            {leader.username}
                                        </span>
                                    </div>
                                </td>

                                {/* Total Invested */}
                                <td style={{ padding: '15px 8px', textAlign: 'right' }}>
                                    <span style={{ fontSize: '0.9rem', color: 'white', fontFamily: 'monospace' }}>
                                        ${leader.totalInvested.toLocaleString()}
                                    </span>
                                </td>

                                {/* Total Profit */}
                                <td style={{ padding: '15px 8px', textAlign: 'right' }}>
                                    <span style={{ fontSize: '0.9rem', color: 'var(--color-success)', fontWeight: 'bold', fontFamily: 'monospace' }}>
                                        +${leader.totalProfit.toLocaleString()}
                                    </span>
                                </td>

                                {/* ROI */}
                                <td style={{ padding: '15px 8px', textAlign: 'right' }}>
                                    <div style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                        padding: '4px 8px',
                                        background: 'rgba(14, 203, 129, 0.1)',
                                        borderRadius: '4px'
                                    }}>
                                        <TrendingUp size={14} color="var(--color-success)" />
                                        <span style={{ fontSize: '0.9rem', color: 'var(--color-success)', fontWeight: 'bold', fontFamily: 'monospace' }}>
                                            {leader.roi.toFixed(1)}%
                                        </span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Note */}
            <div style={{
                marginTop: '20px',
                padding: '15px',
                background: 'rgba(252, 213, 53, 0.05)',
                border: '1px solid rgba(252, 213, 53, 0.2)',
                borderRadius: '8px',
                textAlign: 'center'
            }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                    🏆 Rankings updated daily based on total ROI  | Usernames are anonymized for privacy
                </div>
            </div>
        </div>
    );
}
