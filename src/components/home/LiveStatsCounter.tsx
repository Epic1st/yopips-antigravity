"use client";

import { useEffect, useRef, useState } from "react";
import { TrendingUp, Users, DollarSign, Activity } from "lucide-react";

interface StatCardProps {
    icon: React.ReactNode;
    label: string;
    value: number;
    prefix?: string;
    suffix?: string;
    decimals?: number;
}

function StatCard({ icon, label, value, prefix = "", suffix = "", decimals = 0 }: StatCardProps) {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    // Intersection Observer for scroll animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        const currentRef = ref.current;

        if (currentRef) {
            observer.observe(currentRef);
        }

        return () => {
            if (currentRef) {
                observer.unobserve(currentRef);
            }
        };
    }, []);

    // Count-up animation
    useEffect(() => {
        if (!isVisible) return;

        let startTime: number;
        const duration = 2000; // 2 seconds

        const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);

            setCount(Math.floor(progress * value));

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }, [isVisible, value]);

    const formatNumber = (num: number) => {
        if (decimals > 0) {
            return num.toFixed(decimals);
        }
        return num.toLocaleString();
    };

    return (
        <div ref={ref} className="glass-card" style={{ padding: '30px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            {/* Background Icon */}
            <div style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                opacity: 0.05,
                transform: 'rotate(-15deg)'
            }}>
                <div style={{ transform: 'scale(3)' }}>
                    {icon}
                </div>
            </div>

            {/* Icon */}
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '15px' }}>
                {icon}
            </div>

            {/* Value */}
            <div style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                color: 'var(--color-primary)',
                marginBottom: '10px',
                fontFamily: 'monospace'
            }}>
                {prefix}{formatNumber(count)}{suffix}
            </div>

            {/* Label */}
            <div style={{
                fontSize: '0.9rem',
                color: 'var(--color-text-secondary)',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                fontWeight: 500
            }}>
                {label}
            </div>
        </div>
    );
}

export default function LiveStatsCounter() {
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
                        <Activity size={16} /> LIVE PLATFORM METRICS
                    </div>
                    <h2 className="section-title">Trusted by Thousands</h2>
                    <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
                        Real-time statistics from our growing community of investors
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '30px'
                }}>
                    <StatCard
                        icon={<DollarSign size={40} color="var(--color-success)" />}
                        label="Total AUM"
                        value={45000000}
                        prefix="$"
                        decimals={0}
                    />

                    <StatCard
                        icon={<Users size={40} color="var(--color-primary)" />}
                        label="Active Investors"
                        value={12547}
                        suffix="+"
                    />

                    <StatCard
                        icon={<TrendingUp size={40} color="var(--color-success)" />}
                        label="Total Withdrawals"
                        value={28500000}
                        prefix="$"
                        decimals={0}
                    />

                    <StatCard
                        icon={<Activity size={40} color="var(--color-primary)" />}
                        label="Platform Uptime"
                        value={99.9}
                        suffix="%"
                        decimals={1}
                    />
                </div>

                {/* Trust Message */}
                <div style={{
                    textAlign: 'center',
                    marginTop: '40px',
                    padding: '20px',
                    background: 'rgba(14, 203, 129, 0.05)',
                    border: '1px solid rgba(14, 203, 129, 0.2)',
                    borderRadius: '8px'
                }}>
                    <p style={{ color: 'var(--color-success)', fontSize: '0.9rem', fontWeight: 500 }}>
                        🔒 All withdrawals are processed 24/7 and verifiable on-chain
                    </p>
                </div>
            </div>
        </section>
    );
}
