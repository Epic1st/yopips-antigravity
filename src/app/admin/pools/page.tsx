"use client";

import { useState, useEffect, useCallback } from "react";
import { RefreshCw } from "lucide-react";
import { Pool } from "@prisma/client";

export default function PoolManagement() {
    const [pools, setPools] = useState<Pool[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchPools = useCallback(async () => {
        const res = await fetch("/api/admin/pools");
        if (res.ok) {
            const data = await res.json();
            setPools(data);
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchPools();
    }, [fetchPools]);

    const updatePool = async (id: number, updates: Record<string, unknown>) => {
        await fetch("/api/admin/pools", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, ...updates }),
        });
        fetchPools();
    };

    if (loading) return <div className="p-8 text-white">Loading pools...</div>;

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-8 text-white">Pool Manager</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {pools.map((pool) => (
                    <div key={pool.id} className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-xl font-bold text-white">{pool.name}</h3>
                                <p className="text-sm text-gray-500">{pool.description}</p>
                            </div>
                            <div className="px-3 py-1 bg-gray-800 rounded text-xs font-mono text-gray-400">
                                ID: {pool.id}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Daily APY (%)</label>
                                <div className="flex gap-2">
                                    <input
                                        type="number"
                                        step="0.1"
                                        defaultValue={Number(pool.apy_daily)}
                                        onBlur={(e) => updatePool(pool.id, { apy_daily: parseFloat(e.target.value) })}
                                        className="flex-1 bg-black border border-gray-700 rounded px-3 py-2 text-white focus:border-yellow-500 outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Total Value Locked (TVL)</label>
                                <div className="flex gap-2">
                                    <input
                                        type="number"
                                        defaultValue={Number(pool.tvl)}
                                        onBlur={(e) => updatePool(pool.id, { tvl: parseFloat(e.target.value) })}
                                        className="flex-1 bg-black border border-gray-700 rounded px-3 py-2 text-white focus:border-yellow-500 outline-none"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 pt-4 border-t border-gray-800 flex justify-end">
                            <button className="text-sm text-gray-500 hover:text-white flex items-center gap-2">
                                <RefreshCw size={14} /> Reset Defaults
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
