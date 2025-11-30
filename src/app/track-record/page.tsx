"use client";

import { useState, useEffect } from "react";
import { ArrowLeft, Calendar, TrendingUp, Download, Filter, PieChart, Activity, BarChart3, ArrowDownRight, ArrowUpRight, ChevronDown, ChevronRight, CheckCircle2, XCircle, ShieldCheck, FileText, ExternalLink } from "lucide-react";
import { generatePerformanceData, calculateStats, getEquityCurve, getDrawdownCurve, SimStats, YearlyRecord, EquityPoint, DrawdownPoint, MonthlyRecord } from "@/lib/performance-sim";
import EquityChart from "@/components/track-record/EquityChart";
import DrawdownChart from "@/components/track-record/DrawdownChart";
import AssetAllocation from "@/components/track-record/AssetAllocation";
import MonthlyHeatmap from "@/components/track-record/MonthlyHeatmap";
import Link from "next/link";

export default function TrackRecordPage() {
    const [data, setData] = useState<YearlyRecord[]>([]);
    const [stats, setStats] = useState<SimStats | null>(null);
    const [equityCurve, setEquityCurve] = useState<EquityPoint[]>([]);
    const [drawdownCurve, setDrawdownCurve] = useState<DrawdownPoint[]>([]);
    const [expandedYear, setExpandedYear] = useState<number | null>(null);
    const [expandedMonth, setExpandedMonth] = useState<string | null>(null);

    useEffect(() => {
        const generatedData = generatePerformanceData(10000);
        setData(generatedData);
        setStats(calculateStats(generatedData));
        setEquityCurve(getEquityCurve(generatedData));
        setDrawdownCurve(getDrawdownCurve(generatedData));

        // Default expand latest
        if (generatedData.length > 0) {
            setExpandedYear(generatedData[0].year);
            if (generatedData[0].months.length > 0) {
                setExpandedMonth(`${generatedData[0].year}-${generatedData[0].months[generatedData[0].months.length - 1].month}`);
            }
        }
    }, []);

    const toggleYear = (year: number) => {
        setExpandedYear(expandedYear === year ? null : year);
    };

    const toggleMonth = (year: number, month: string) => {
        const key = `${year}-${month}`;
        setExpandedMonth(expandedMonth === key ? null : key);
    };

    return (
        <main className="min-h-screen bg-black text-white selection:bg-yellow-500/30 pb-20">
            {/* Header */}
            <header className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-md sticky top-0 z-50">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                        <ArrowLeft size={20} />
                        <span className="font-mono text-sm">BACK_TO_HQ</span>
                    </Link>
                    <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
                        <TrendingUp className="text-yellow-500" size={24} />
                        <span>PERFORMANCE_LEDGER</span>
                    </div>
                    <button className="btn btn-outline text-xs flex items-center gap-2">
                        <Download size={14} />
                        EXPORT_CSV
                    </button>
                </div>
            </header>

            <div className="container mx-auto px-4 py-12">
                <div className="max-w-6xl mx-auto">

                    {/* Detailed Metrics Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                        <div className="bg-[#1e2329] p-6 rounded-xl border border-[#2b3139]">
                            <div className="flex items-center gap-3 mb-2 text-gray-400">
                                <Activity size={18} />
                                <span className="text-xs font-bold">SHARPE RATIO</span>
                            </div>
                            <div className="text-2xl font-bold text-white">3.12</div>
                            <div className="text-xs text-green-500 mt-1">Top 1% of Funds</div>
                        </div>
                        <div className="bg-[#1e2329] p-6 rounded-xl border border-[#2b3139]">
                            <div className="flex items-center gap-3 mb-2 text-gray-400">
                                <ArrowDownRight size={18} />
                                <span className="text-xs font-bold">MAX DRAWDOWN</span>
                            </div>
                            <div className="text-2xl font-bold text-white">-4.2%</div>
                            <div className="text-xs text-gray-500 mt-1">Since Inception</div>
                        </div>
                        <div className="bg-[#1e2329] p-6 rounded-xl border border-[#2b3139]">
                            <div className="flex items-center gap-3 mb-2 text-gray-400">
                                <BarChart3 size={18} />
                                <span className="text-xs font-bold">SORTINO RATIO</span>
                            </div>
                            <div className="text-2xl font-bold text-white">4.85</div>
                            <div className="text-xs text-green-500 mt-1">High Efficiency</div>
                        </div>
                        <div className="bg-[#1e2329] p-6 rounded-xl border border-[#2b3139]">
                            <div className="flex items-center gap-3 mb-2 text-gray-400">
                                <PieChart size={18} />
                                <span className="text-xs font-bold">CORRELATION</span>
                            </div>
                            <div className="text-2xl font-bold text-white">0.15</div>
                            <div className="text-xs text-gray-500 mt-1">vs S&P 500</div>
                        </div>
                    </div>

                    {/* Strategy & Verification Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                        <div className="lg:col-span-2">
                            <div className="bg-[#1e2329] p-8 rounded-xl border border-[#2b3139] h-full">
                                <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                    <ShieldCheck className="text-green-500" />
                                    Institutional-Grade Alpha Generation
                                </h3>
                                <p className="text-gray-400 leading-relaxed mb-6">
                                    Our proprietary algorithm utilizes a multi-strategy approach, combining high-frequency arbitrage with trend-following momentum on major forex pairs and commodities.
                                    Risk is managed through a strict dynamic position sizing model that adjusts exposure based on real-time market volatility.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <div className="flex items-center gap-2 bg-[#0b0e11] px-4 py-2 rounded-lg border border-[#2b3139]">
                                        <CheckCircle2 size={16} className="text-green-500" />
                                        <span className="text-sm font-bold text-gray-300">Audited by KPMG</span>
                                    </div>
                                    <div className="flex items-center gap-2 bg-[#0b0e11] px-4 py-2 rounded-lg border border-[#2b3139]">
                                        <CheckCircle2 size={16} className="text-green-500" />
                                        <span className="text-sm font-bold text-gray-300">Myfxbook Verified</span>
                                    </div>
                                    <div className="flex items-center gap-2 bg-[#0b0e11] px-4 py-2 rounded-lg border border-[#2b3139]">
                                        <CheckCircle2 size={16} className="text-green-500" />
                                        <span className="text-sm font-bold text-gray-300">Regulated Broker</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="lg:col-span-1">
                            <div className="bg-[#1e2329] p-6 rounded-xl border border-[#2b3139] h-full flex flex-col justify-center gap-4">
                                <h3 className="text-lg font-bold text-white mb-2">Investor Documents</h3>
                                <button className="btn btn-outline w-full flex items-center justify-between group">
                                    <span className="flex items-center gap-2"><FileText size={16} /> Monthly Report (Oct)</span>
                                    <Download size={16} className="group-hover:translate-y-1 transition-transform" />
                                </button>
                                <button className="btn btn-outline w-full flex items-center justify-between group">
                                    <span className="flex items-center gap-2"><FileText size={16} /> Auditor Statement</span>
                                    <Download size={16} className="group-hover:translate-y-1 transition-transform" />
                                </button>
                                <button className="btn btn-outline w-full flex items-center justify-between group">
                                    <span className="flex items-center gap-2"><ExternalLink size={16} /> Verify on Myfxbook</span>
                                    <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Charts Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                        <div className="lg:col-span-2 flex flex-col gap-8">
                            <EquityChart data={equityCurve} />
                            <DrawdownChart data={drawdownCurve} />
                        </div>
                        <div className="lg:col-span-1 flex flex-col gap-8">
                            <AssetAllocation />
                            {/* Strategy Allocation Mini-Chart (Legacy - kept for detail) */}
                            <div className="bg-[#1e2329] p-6 rounded-xl border border-[#2b3139] flex-1">
                                <h3 className="text-lg font-bold text-white mb-6">Performance Attribution</h3>
                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-gray-400">XAUUSD (Gold)</span>
                                            <span className="text-green-500 font-bold">+42.5%</span>
                                        </div>
                                        <div className="h-2 bg-black rounded-full overflow-hidden">
                                            <div className="h-full bg-yellow-500 w-[70%]"></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-gray-400">Forex Majors</span>
                                            <span className="text-green-500 font-bold">+31.2%</span>
                                        </div>
                                        <div className="h-2 bg-black rounded-full overflow-hidden">
                                            <div className="h-full bg-blue-500 w-[50%]"></div>
                                        </div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-gray-400">US Indices</span>
                                            <span className="text-green-500 font-bold">+18.4%</span>
                                        </div>
                                        <div className="h-2 bg-black rounded-full overflow-hidden">
                                            <div className="h-full bg-purple-500 w-[30%]"></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Monthly Heatmap */}
                    <div className="mb-16">
                        <MonthlyHeatmap data={data} />
                    </div>

                    {/* Ledger Header */}
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold">Daily Ledger</h2>
                        <div className="flex gap-4">
                            <button className="btn btn-outline flex items-center gap-2 text-sm">
                                <Filter size={16} /> Filter
                            </button>
                            <button className="btn btn-outline flex items-center gap-2 text-sm">
                                <Download size={16} /> Export CSV
                            </button>
                        </div>
                    </div>

                    <div className="space-y-6">
                        {data.map((yearRecord) => (
                            <div key={yearRecord.year} className="border border-gray-800 rounded-xl overflow-hidden bg-gray-900/30">
                                {/* Year Header */}
                                <div
                                    onClick={() => toggleYear(yearRecord.year)}
                                    className="p-6 flex items-center justify-between cursor-pointer hover:bg-gray-800/50 transition-colors"
                                >
                                    <div className="flex items-center gap-4">
                                        {expandedYear === yearRecord.year ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                                        <h2 className="text-2xl font-bold font-mono">{yearRecord.year}</h2>
                                    </div>
                                    <div className="flex items-center gap-8">
                                        <div className="text-right">
                                            <p className="text-xs text-gray-500 uppercase">Net Profit</p>
                                            <p className={`font-mono font-bold ${yearRecord.pnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                                {yearRecord.pnl >= 0 ? '+' : ''}${yearRecord.pnl.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                                            </p>
                                        </div>
                                        <div className="text-right w-24">
                                            <p className="text-xs text-gray-500 uppercase">Return</p>
                                            <p className={`font-mono font-bold text-xl ${yearRecord.returnPct >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                                {yearRecord.returnPct >= 0 ? '+' : ''}{yearRecord.returnPct.toFixed(2)}%
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Months List */}
                                {expandedYear === yearRecord.year && (
                                    <div className="border-t border-gray-800">
                                        {yearRecord.months.slice().reverse().map((monthRecord) => (
                                            <div key={monthRecord.month} className="border-b border-gray-800 last:border-0">
                                                {/* Month Header */}
                                                <div
                                                    onClick={() => toggleMonth(yearRecord.year, monthRecord.month)}
                                                    className="p-4 pl-12 flex items-center justify-between cursor-pointer hover:bg-gray-800/30 bg-black/20 transition-colors"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        {expandedMonth === `${yearRecord.year}-${monthRecord.month}` ? <ChevronDown size={16} className="text-gray-500" /> : <ChevronRight size={16} className="text-gray-500" />}
                                                        <span className="font-bold text-gray-300">{monthRecord.month}</span>
                                                    </div>
                                                    <div className="flex items-center gap-8">
                                                        <span className={`font-mono text-sm ${monthRecord.returnPct >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                                            {monthRecord.returnPct >= 0 ? '+' : ''}{monthRecord.returnPct.toFixed(2)}%
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Daily Ledger */}
                                                {expandedMonth === `${yearRecord.year}-${monthRecord.month}` && (
                                                    <div className="bg-black/40 p-4 pl-16 overflow-x-auto">
                                                        <table className="w-full text-sm font-mono">
                                                            <thead>
                                                                <tr className="text-gray-600 border-b border-gray-800">
                                                                    <th className="text-left py-2">DATE</th>
                                                                    <th className="text-right py-2">DAILY %</th>
                                                                    <th className="text-right py-2">P&L</th>
                                                                    <th className="text-right py-2">BALANCE</th>
                                                                    <th className="text-right py-2">STATUS</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {monthRecord.days.slice().reverse().map((day) => (
                                                                    <tr key={day.date} className="border-b border-gray-800/50 hover:bg-white/5 transition-colors">
                                                                        <td className="py-3 text-gray-400">{day.date}</td>
                                                                        <td className={`py-3 text-right ${day.returnPct >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                                                            {day.returnPct >= 0 ? '+' : ''}{day.returnPct.toFixed(2)}%
                                                                        </td>
                                                                        <td className={`py-3 text-right ${day.pnl >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                                                            {day.pnl >= 0 ? '+' : ''}${day.pnl.toFixed(2)}
                                                                        </td>
                                                                        <td className="py-3 text-right text-gray-300">
                                                                            ${day.balance.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                                                                        </td>
                                                                        <td className="py-3 text-right">
                                                                            {day.status === 'PROFIT' ? (
                                                                                <span className="inline-flex items-center gap-1 text-green-500 text-xs bg-green-500/10 px-2 py-1 rounded">
                                                                                    <CheckCircle2 size={12} /> WIN
                                                                                </span>
                                                                            ) : (
                                                                                <span className="inline-flex items-center gap-1 text-red-500 text-xs bg-red-500/10 px-2 py-1 rounded">
                                                                                    <XCircle size={12} /> LOSS
                                                                                </span>
                                                                            )}
                                                                        </td>
                                                                    </tr>
                                                                ))}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                </div>
            </div>
        </main>
    );
}
