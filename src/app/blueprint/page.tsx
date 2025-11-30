"use client";

import Link from "next/link";
import { ArrowLeft, ShieldCheck, TrendingUp, Wallet, Lock, Server, BarChart3, ArrowRight, CheckCircle2 } from "lucide-react";

export default function BlueprintPage() {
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
                        <Server className="text-blue-500" size={24} />
                        <span>THE_BLUEPRINT_PROTOCOL</span>
                    </div>
                    <div className="w-20"></div> {/* Spacer */}
                </div>
            </header>

            <div className="container mx-auto px-4 py-12 max-w-5xl">

                <div className="text-center mb-20">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Institutional Grade <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">Wealth Architecture</span></h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        The exact infrastructure used by hedge funds to generate consistent alpha, now accessible via a simplified 3-step protocol.
                    </p>
                </div>

                {/* Step 1: Secure Access */}
                <section className="mb-24 relative">
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-transparent hidden md:block"></div>
                    <div className="md:pl-24 relative">
                        <div className="absolute left-0 top-0 w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center font-bold text-2xl text-black hidden md:flex z-10 shadow-[0_0_20px_rgba(59,130,246,0.5)]">1</div>

                        <div className="bg-[#111] border border-gray-800 rounded-2xl p-8 md:p-12 overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Lock size={200} />
                            </div>

                            <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
                                <span className="md:hidden bg-blue-500 text-black w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                                Secure Access
                            </h2>

                            <div className="grid md:grid-cols-2 gap-12 relative z-10">
                                <div>
                                    <p className="text-gray-300 leading-relaxed mb-6">
                                        Retail traders usually trade against the house (B-Book). We plug you directly into our <strong>Institutional Liquidity Pool</strong> via an A-Book execution model. This means your trades are executed on the real interbank market.
                                    </p>
                                    <ul className="space-y-4">
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="text-blue-500 shrink-0 mt-1" size={18} />
                                            <span className="text-gray-400"><strong>Segregated Accounts:</strong> Your capital is held in Tier-1 bank segregated accounts, separate from company funds.</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="text-blue-500 shrink-0 mt-1" size={18} />
                                            <span className="text-gray-400"><strong>Institutional KYC:</strong> Rigorous identity verification ensures compliance with global anti-money laundering (AML) standards.</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="text-blue-500 shrink-0 mt-1" size={18} />
                                            <span className="text-gray-400"><strong>256-bit Encryption:</strong> Military-grade security protocols protect your data and transaction history.</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="bg-black/50 rounded-xl p-6 border border-gray-800">
                                    <h3 className="font-mono text-sm text-blue-400 mb-4">INFRASTRUCTURE_LAYER</h3>
                                    <div className="space-y-3 font-mono text-xs text-gray-500">
                                        <div className="flex justify-between border-b border-gray-800 pb-2">
                                            <span>LIQUIDITY_PROVIDER</span>
                                            <span className="text-white">LMAX_DIGITAL</span>
                                        </div>
                                        <div className="flex justify-between border-b border-gray-800 pb-2">
                                            <span>EXECUTION_TYPE</span>
                                            <span className="text-white">DMA (Direct Market Access)</span>
                                        </div>
                                        <div className="flex justify-between border-b border-gray-800 pb-2">
                                            <span>LATENCY</span>
                                            <span className="text-white">&lt; 12ms</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span>SERVER_LOCATION</span>
                                            <span className="text-white">LD4 (London Equinix)</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Step 2: Deploy Portfolio */}
                <section className="mb-24 relative">
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-yellow-500 to-transparent hidden md:block"></div>
                    <div className="md:pl-24 relative">
                        <div className="absolute left-0 top-0 w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center font-bold text-2xl text-black hidden md:flex z-10 shadow-[0_0_20px_rgba(234,179,8,0.5)]">2</div>

                        <div className="bg-[#111] border border-gray-800 rounded-2xl p-8 md:p-12 overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Server size={200} />
                            </div>

                            <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
                                <span className="md:hidden bg-yellow-500 text-black w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                                Deploy Portfolio
                            </h2>

                            <div className="grid md:grid-cols-2 gap-12 relative z-10">
                                <div>
                                    <p className="text-gray-300 leading-relaxed mb-6">
                                        Once funded, your capital is automatically allocated across our <strong>"Swiss Army Knife"</strong> multi-strategy portfolio. We don't just trade one asset; we hedge across uncorrelated markets to smooth out volatility.
                                    </p>
                                    <ul className="space-y-4">
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="text-yellow-500 shrink-0 mt-1" size={18} />
                                            <span className="text-gray-400"><strong>AI Allocation:</strong> Our proprietary 'Cortex' engine rebalances your portfolio every 4 hours based on market sentiment.</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="text-yellow-500 shrink-0 mt-1" size={18} />
                                            <span className="text-gray-400"><strong>Risk Management:</strong> Hard stop-losses and equity protection algorithms prevent catastrophic drawdowns.</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="text-yellow-500 shrink-0 mt-1" size={18} />
                                            <span className="text-gray-400"><strong>High-Water Mark:</strong> We only charge performance fees on <em>new</em> profits. If we don't win, we don't eat.</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="bg-black/50 rounded-xl p-6 border border-gray-800">
                                    <h3 className="font-mono text-sm text-yellow-500 mb-4">ALLOCATION_MATRIX</h3>
                                    <div className="space-y-4">
                                        <div>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="text-gray-400">GOLD (XAUUSD)</span>
                                                <span className="text-white">40%</span>
                                            </div>
                                            <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                                                <div className="h-full bg-yellow-500 w-[40%]"></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="text-gray-400">FOREX MAJORS</span>
                                                <span className="text-white">35%</span>
                                            </div>
                                            <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                                                <div className="h-full bg-blue-500 w-[35%]"></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="text-gray-400">US TREASURIES</span>
                                                <span className="text-white">15%</span>
                                            </div>
                                            <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                                                <div className="h-full bg-green-500 w-[15%]"></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="text-gray-400">CRYPTO ARBITRAGE</span>
                                                <span className="text-white">10%</span>
                                            </div>
                                            <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                                                <div className="h-full bg-purple-500 w-[10%]"></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Step 3: Funnel Profits */}
                <section className="mb-24 relative">
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-green-500 to-transparent hidden md:block"></div>
                    <div className="md:pl-24 relative">
                        <div className="absolute left-0 top-0 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center font-bold text-2xl text-black hidden md:flex z-10 shadow-[0_0_20px_rgba(34,197,94,0.5)]">3</div>

                        <div className="bg-[#111] border border-gray-800 rounded-2xl p-8 md:p-12 overflow-hidden relative">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <Wallet size={200} />
                            </div>

                            <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
                                <span className="md:hidden bg-green-500 text-black w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
                                Funnel Profits
                            </h2>

                            <div className="grid md:grid-cols-2 gap-12 relative z-10">
                                <div>
                                    <p className="text-gray-300 leading-relaxed mb-6">
                                        This is the endgame. You have full control over your capital. Withdraw your profits monthly to supplement your income, or enable <strong>Auto-Compound</strong> to accelerate your wealth generation exponentially.
                                    </p>
                                    <ul className="space-y-4">
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="text-green-500 shrink-0 mt-1" size={18} />
                                            <span className="text-gray-400"><strong>Instant Withdrawals:</strong> USDT (TRC20/ERC20) withdrawals are processed automatically 24/7. Bank wires take 1-3 business days.</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="text-green-500 shrink-0 mt-1" size={18} />
                                            <span className="text-gray-400"><strong>No Lock-in Periods:</strong> Your capital is liquid. You can close your account and withdraw 100% of funds at any time.</span>
                                        </li>
                                        <li className="flex items-start gap-3">
                                            <CheckCircle2 className="text-green-500 shrink-0 mt-1" size={18} />
                                            <span className="text-gray-400"><strong>Tax Reporting:</strong> We provide detailed annual statements compatible with major tax jurisdictions.</span>
                                        </li>
                                    </ul>
                                </div>
                                <div className="bg-black/50 rounded-xl p-6 border border-gray-800 flex flex-col justify-center items-center text-center">
                                    <div className="mb-4">
                                        <p className="text-gray-400 text-sm mb-1">COMPOUNDING POWER</p>
                                        <p className="text-3xl font-bold text-white">$10k <span className="text-gray-600 mx-2">→</span> <span className="text-green-500">$31k</span></p>
                                        <p className="text-xs text-gray-500 mt-1">in 12 months @ 10% monthly</p>
                                    </div>
                                    <div className="w-full h-32 flex items-end justify-center gap-2">
                                        <div className="w-8 bg-gray-800 h-[30%] rounded-t"></div>
                                        <div className="w-8 bg-gray-800 h-[40%] rounded-t"></div>
                                        <div className="w-8 bg-gray-800 h-[55%] rounded-t"></div>
                                        <div className="w-8 bg-gray-800 h-[75%] rounded-t"></div>
                                        <div className="w-8 bg-green-500 h-[100%] rounded-t shadow-[0_0_15px_rgba(34,197,94,0.5)]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="text-center">
                    <Link href="/register" className="btn btn-primary px-10 py-5 text-xl inline-flex items-center gap-3">
                        START_PROTOCOL_EXECUTION <ArrowRight size={24} />
                    </Link>
                    <p className="mt-4 text-gray-500 text-sm">Minimum capital requirement: $100.00 USD</p>
                </div>

            </div>
        </main>
    );
}
