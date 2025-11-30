"use client";

import { Award, TrendingUp, Calendar, DollarSign, Star, Lock } from "lucide-react";

interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    unlocked: boolean;
    progress?: number;
    total?: number;
}

const achievements: Achievement[] = [
    {
        id: "first_investment",
        title: "First Steps",
        description: "Make your first investment",
        icon: <Star size={32} />,
        unlocked: true
    },
    {
        id: "1k_milestone",
        title: "$1K Investor",
        description: "Invest a total of $1,000",
        icon: <DollarSign size={32} />,
        unlocked: true
    },
    {
        id: "10k_milestone",
        title: "$10K Club",
        description: "Reach $10,000 in total investments",
        icon: <TrendingUp size={32} />,
        unlocked: true,
        progress: 8500,
        total: 10000
    },
    {
        id: "6month_veteran",
        title: "6-Month Veteran",
        description: "Active investor for 6 months",
        icon: <Calendar size={32} />,
        unlocked: false,
        progress: 4,
        total: 6
    },
    {
        id: "diversified",
        title: "Diversified Portfolio",
        description: "Invest in 5 different assets",
        icon: <Award size={32} />,
        unlocked: false,
        progress: 2,
        total: 5
    },
    {
        id: "high_roller",
        title: "High Roller",
        description: "Single investment of $50,000+",
        icon: <Star size={32} />,
        unlocked: false
    }
];

export default function AchievementBadges() {
    return (
        <div className="glass-card" style={{ padding: '30px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
                <Award size={24} color="var(--color-primary)" />
                <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'white', margin: 0 }}>
                    Achievements
                </h3>
            </div>

            {/* Achievement Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '15px' }}>
                {achievements.map((achievement) => (
                    <div
                        key={achievement.id}
                        style={{
                            background: achievement.unlocked ? 'rgba(252, 213, 53, 0.1)' : 'rgba(0,0,0,0.3)',
                            border: `1px solid ${achievement.unlocked ? 'var(--color-primary)' : 'var(--border-color)'}`,
                            borderRadius: '8px',
                            padding: '20px',
                            textAlign: 'center',
                            position: 'relative',
                            opacity: achievement.unlocked ? 1 : 0.6,
                            transition: 'all 0.3s'
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'translateY(-5px)';
                            e.currentTarget.style.boxShadow = '0 10px 20px rgba(0,0,0,0.3)';
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'translateY(0)';
                            e.currentTarget.style.boxShadow = 'none';
                        }}
                    >
                        {/* Lock Icon for Locked Achievements */}
                        {!achievement.unlocked && (
                            <div style={{
                                position: 'absolute',
                                top: '10px',
                                right: '10px',
                                background: 'rgba(0,0,0,0.5)',
                                borderRadius: '50%',
                                padding: '5px'
                            }}>
                                <Lock size={14} color="#888" />
                            </div>
                        )}

                        {/* Icon */}
                        <div style={{
                            color: achievement.unlocked ? 'var(--color-primary)' : '#555',
                            marginBottom: '15px',
                            display: 'flex',
                            justifyContent: 'center'
                        }}>
                            {achievement.icon}
                        </div>

                        {/* Title */}
                        <div style={{
                            fontSize: '0.9rem',
                            fontWeight: 'bold',
                            color: achievement.unlocked ? 'white' : '#888',
                            marginBottom: '8px'
                        }}>
                            {achievement.title}
                        </div>

                        {/* Description */}
                        <div style={{
                            fontSize: '0.75rem',
                            color: 'var(--color-text-secondary)',
                            marginBottom: '10px'
                        }}>
                            {achievement.description}
                        </div>

                        {/* Progress Bar */}
                        {achievement.progress !== undefined && achievement.total && (
                            <div style={{ marginTop: '10px' }}>
                                <div style={{
                                    width: '100%',
                                    height: '4px',
                                    background: 'rgba(0,0,0,0.3)',
                                    borderRadius: '2px',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        width: `${(achievement.progress / achievement.total) * 100}%`,
                                        height: '100%',
                                        background: achievement.unlocked ? 'var(--color-success)' : 'var(--color-primary)',
                                        transition: 'width 0.5s ease-out'
                                    }} />
                                </div>
                                <div style={{
                                    fontSize: '0.7rem',
                                    color: achievement.unlocked ? 'var(--color-success)' : 'var(--color-primary)',
                                    marginTop: '5px',
                                    fontWeight: 500
                                }}>
                                    {achievement.progress}/{achievement.total}
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {/* Stats */}
            <div style={{
                marginTop: '30px',
                padding: '15px',
                background: 'rgba(0,0,0,0.3)',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'center',
                gap: '40px'
            }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-primary)', fontFamily: 'monospace' }}>
                        {achievements.filter(a => a.unlocked).length}/{achievements.length}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                        Unlocked
                    </div>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-success)', fontFamily: 'monospace' }}>
                        {Math.round((achievements.filter(a => a.unlocked).length / achievements.length) * 100)}%
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>
                        Completion
                    </div>
                </div>
            </div>
        </div>
    );
}
