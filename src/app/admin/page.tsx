import { prisma } from "@/lib/prisma";
import { Users, Layers, DollarSign, Activity } from "lucide-react";

export default async function AdminDashboard() {
    // Fetch high-level stats
    const userCount = await prisma.user.count();
    const pools = await prisma.pool.findMany();
    const totalTVL = pools.reduce((acc, pool) => acc + Number(pool.tvl), 0);
    const totalDeposited = await prisma.portfolio.aggregate({
        _sum: { total_deposited: true }
    });

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-8 text-white">System Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                {/* Stat Card 1 */}
                <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-gray-500 text-sm font-medium">TOTAL USERS</p>
                            <h2 className="text-3xl font-bold text-white mt-1">{userCount}</h2>
                        </div>
                        <div className="p-2 bg-blue-500/10 rounded-lg">
                            <Users className="text-blue-500" size={24} />
                        </div>
                    </div>
                </div>

                {/* Stat Card 2 */}
                <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-gray-500 text-sm font-medium">GLOBAL TVL</p>
                            <h2 className="text-3xl font-bold text-white mt-1">
                                ${totalTVL.toLocaleString()}
                            </h2>
                        </div>
                        <div className="p-2 bg-green-500/10 rounded-lg">
                            <DollarSign className="text-green-500" size={24} />
                        </div>
                    </div>
                </div>

                {/* Stat Card 3 */}
                <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-gray-500 text-sm font-medium">ACTIVE POOLS</p>
                            <h2 className="text-3xl font-bold text-white mt-1">{pools.length}</h2>
                        </div>
                        <div className="p-2 bg-yellow-500/10 rounded-lg">
                            <Layers className="text-yellow-500" size={24} />
                        </div>
                    </div>
                </div>

                {/* Stat Card 4 */}
                <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-gray-500 text-sm font-medium">REAL DEPOSITS</p>
                            <h2 className="text-3xl font-bold text-white mt-1">
                                ${Number(totalDeposited._sum.total_deposited || 0).toLocaleString()}
                            </h2>
                        </div>
                        <div className="p-2 bg-purple-500/10 rounded-lg">
                            <Activity className="text-purple-500" size={24} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Activity Log Placeholder */}
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-4">Live System Logs</h3>
                <div className="space-y-2 font-mono text-sm text-gray-400">
                    <div className="flex gap-4 border-b border-gray-800 pb-2">
                        <span className="text-gray-600">14:23:01</span>
                        <span className="text-blue-400">[INFO]</span>
                        <span>System health check passed. Latency: 12ms</span>
                    </div>
                    <div className="flex gap-4 border-b border-gray-800 pb-2">
                        <span className="text-gray-600">14:22:45</span>
                        <span className="text-green-400">[EXEC]</span>
                        <span>Cron job &apos;yield_payout&apos; completed successfully.</span>
                    </div>
                    <div className="flex gap-4 border-b border-gray-800 pb-2">
                        <span className="text-gray-600">14:21:12</span>
                        <span className="text-yellow-400">[WARN]</span>
                        <span>High traffic detected on /api/market. Rate limiting active.</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
