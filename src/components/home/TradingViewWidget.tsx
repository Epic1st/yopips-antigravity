"use client";

import { useEffect, useRef } from "react";
import { TrendingUp } from "lucide-react";

declare global {
    interface Window {
        TradingView: {
            widget: new (config: unknown) => unknown;
        };
    }
}

export default function TradingViewWidget() {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Load TradingView widget script
        const script = document.createElement('script');
        script.src = 'https://s3.tradingview.com/tv.js';
        script.async = true;
        script.onload = () => {
            if (containerRef.current && window.TradingView) {
                new window.TradingView.widget({
                    autosize: true,
                    symbol: "OANDA:XAUUSD",
                    interval: "60",
                    timezone: "Etc/UTC",
                    theme: "dark",
                    style: "1",
                    locale: "en",
                    toolbar_bg: "#0b0e11",
                    enable_publishing: false,
                    hide_top_toolbar: false,
                    hide_legend: false,
                    save_image: false,
                    container_id: "tradingview_widget",
                    studies: [
                        "STD;SMA"
                    ]
                });
            }
        };
        document.head.appendChild(script);

        return () => {
            // Cleanup
            if (script.parentNode) {
                script.parentNode.removeChild(script);
            }
        };
    }, []);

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
                        <TrendingUp size={16} /> LIVE TRADING
                    </div>
                    <h2 className="section-title">Gold (XAUUSD) Live Chart</h2>
                    <p style={{ color: 'var(--color-text-secondary)', maxWidth: '700px', margin: '0 auto' }}>
                        Watch our AI algorithm trade gold in real-time. All trades are verified on MyFXBook.
                    </p>
                </div>

                <div className="glass-card" style={{ padding: '20px', height: '600px', position: 'relative' }}>
                    <div
                        id="tradingview_widget"
                        ref={containerRef}
                        style={{ height: '100%', width: '100%' }}
                    />

                    {/* Overlay Info */}
                    <div style={{
                        position: 'absolute',
                        bottom: '30px',
                        left: '30px',
                        background: 'rgba(0,0,0,0.8)',
                        padding: '15px 20px',
                        borderRadius: '8px',
                        border: '1px solid var(--color-primary)',
                        zIndex: 10
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                            <div style={{
                                width: '10px',
                                height: '10px',
                                borderRadius: '50%',
                                background: 'var(--color-success)',
                                animation: 'pulse 2s infinite'
                            }} />
                            <span style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'white' }}>
                                LIVE TRADING ACTIVE
                            </span>
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                            Algorithm: Quantex Pro AI | Verified by MyFXBook
                        </div>
                    </div>
                </div>

                {/* CTA */}
                <div style={{ textAlign: 'center', marginTop: '30px' }}>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '15px' }}>
                        See detailed trade history and performance metrics
                    </p>
                    <a
                        href="https://www.myfxbook.com/members/YoForexLLC/quantex-pro-ai/11789404"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}
                    >
                        View MyFXBook Report
                        <TrendingUp size={18} />
                    </a>
                </div>
            </div>

            {/* Pulse Animation */}
            <style jsx>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
        </section>
    );
}
