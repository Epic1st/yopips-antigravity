import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { User, Wallet, TrendingUp, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import SignOutButton from "@/components/SignOutButton"; // We'll create this small client component

export default async function DashboardPage() {
    const session = await getServerSession(authOptions);

    if (!session) {
        redirect("/login");
    }

    // Fetch real user data
    const user = await prisma.user.findUnique({
        where: { email: session.user?.email || "" },
        include: { portfolio: true },
    });

    if (!user) {
        return <div>User not found</div>;
    }

    const portfolio = user.portfolio;

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Top Nav */}
            <nav className="border-b border-gray-800 bg-gray-900/50 backdrop-blur-md sticky top-0 z-50">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <div className="flex items-center gap-2 font-bold text-xl">
                        <TrendingUp className="text-yellow-500" />
                        <span className="tracking-tight">YOPIPS<span className="text-gray-500">TERMINAL</span></span>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center">
                                <User size={16} className="text-gray-400" />
                            </div>
                            <div className="text-sm">
                                <div className="font-medium text-white">{user.name}</div>
                                <div className="text-xs text-gray-500">{user.email}</div>
                            </div>
                        </div>
                        <SignOutButton />
                    </div>
                </div>
            </nav>

            <main className="container mx-auto px-6 py-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    {/* Balance Card */}
                    <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">TOTAL BALANCE</p>
                                <h2 className="text-3xl font-bold text-white mt-1">
                                    ${Number(portfolio?.balance_usdt || 0).toLocaleString()}
                                </h2>
                            </div>
                            <div className="p-2 bg-yellow-500/10 rounded-lg">
                                <Wallet className="text-yellow-500" size={24} />
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-green-500">
                            <ArrowUpRight size={16} />
                            <span>+0.0% (Today)</span>
                        </div>
                    </div>

                    {/* Deposited Card */}
                    <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">TOTAL DEPOSITED</p>
                                <h2 className="text-3xl font-bold text-white mt-1">
                                    ${Number(portfolio?.total_deposited || 0).toLocaleString()}
                                </h2>
                            </div>
                            <div className="p-2 bg-blue-500/10 rounded-lg">
                                <ArrowDownLeft className="text-blue-500" size={24} />
                            </div>
                        </div>
                    </div>

                    {/* Withdrawn Card */}
                    <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <p className="text-gray-500 text-sm font-medium">TOTAL WITHDRAWN</p>
                                <h2 className="text-3xl font-bold text-white mt-1">
                                    ${Number(portfolio?.total_withdrawn || 0).toLocaleString()}
                                </h2>
                            </div>
                            <div className="p-2 bg-green-500/10 rounded-lg">
                                <ArrowUpRight className="text-green-500" size={24} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Placeholder for detailed charts/tables */}
                <div className="bg-gray-900/30 border border-gray-800 rounded-xl p-10 text-center">
                    <p className="text-gray-500">Detailed portfolio analytics and active pool performance will appear here.</p>
                    <button className="mt-4 btn btn-primary">
                        Deposit Funds
                    </button>
                </div>
            </main>
        </div>
    );
}
