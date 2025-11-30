"use client";

import { motion } from "framer-motion";
import { TrendingUp, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function PerformanceTrailer() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount(c => (c < 482 ? c + 2 : 482));
        }, 10);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full max-w-md bg-[#1e2329] rounded-2xl border border-[#2b3139] overflow-hidden shadow-2xl relative group cursor-pointer hover:border-green-500/50 transition-colors">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10 pointer-events-none"></div>

            {/* Animated Background Graph */}
            <div className="absolute inset-0 opacity-20">
                <svg viewBox="0 0 100 50" className="w-full h-full" preserveAspectRatio="none">
                    <motion.path
                        d="M0,50 Q20,40 40,30 T100,5 L100,50 Z"
                        fill="#0ecb81"
                        initial={{ d: "M0,50 L100,50 L100,50 Z" }}
                        animate={{ d: "M0,50 Q20,45 40,35 T100,5 L100,50 Z" }}
                        transition={{ duration: 2, ease: "easeOut" }}
                    />
                </svg>
            </div>

            <div className="relative z-20 p-8 flex flex-col items-center text-center h-full justify-center min-h-[300px]">
                <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
                    <TrendingUp className="text-green-500" size={32} />
                </div>

                <h3 className="text-gray-400 text-sm font-bold tracking-widest mb-2">LIVE PERFORMANCE</h3>

                <div className="text-5xl font-bold text-white mb-2 flex items-baseline gap-1">
                    <span className="text-green-500">+</span>
                    {count.toFixed(1)}%
                </div>

                <p className="text-gray-500 text-xs mb-8">TOTAL RETURN 2020-2025</p>

                <Link href="/track-record" className="btn btn-primary w-full flex items-center justify-center gap-2 group-hover:bg-green-500 group-hover:text-black transition-all">
                    VERIFY LEDGER <ArrowRight size={16} />
                </Link>
            </div>

            {/* Floating Particles */}
            <div className="absolute top-4 right-4 z-20">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </div>
        </div>
    );
}
