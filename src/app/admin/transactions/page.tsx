"use client";

import { useState, useEffect, useCallback } from "react";
import { CheckCircle, XCircle, Clock } from "lucide-react";
import { Transaction, User } from "@prisma/client";

type TransactionWithUser = Transaction & { user: User };

export default function TransactionManagement() {
    const [transactions, setTransactions] = useState<TransactionWithUser[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchTransactions = useCallback(async () => {
        const res = await fetch("/api/admin/transactions");
        if (res.ok) {
            const data = await res.json();
            setTransactions(data);
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchTransactions();
    }, [fetchTransactions]);

    const updateStatus = async (id: string, status: string) => {
        if (!confirm(`Are you sure you want to mark this as ${status}?`)) return;

        await fetch("/api/admin/transactions", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, status }),
        });
        fetchTransactions();
    };

    if (loading) return <div className="p-8 text-white">Loading transactions...</div>;

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-8 text-white">Transaction Center</h1>

            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm text-gray-400">
                    <thead className="bg-gray-800 text-gray-200 uppercase font-bold">
                        <tr>
                            <th className="p-4">Date</th>
                            <th className="p-4">User</th>
                            <th className="p-4">Type</th>
                            <th className="p-4 text-right">Amount</th>
                            <th className="p-4 text-center">Status</th>
                            <th className="p-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {transactions.map((tx) => (
                            <tr key={tx.id} className="hover:bg-gray-800/50 transition-colors">
                                <td className="p-4 font-mono">
                                    {new Date(tx.created_at).toLocaleDateString()}
                                    <div className="text-xs text-gray-600">{new Date(tx.created_at).toLocaleTimeString()}</div>
                                </td>
                                <td className="p-4">
                                    <div className="text-white">{tx.user?.name || 'Unknown'}</div>
                                    <div className="text-xs">{tx.user?.email}</div>
                                </td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${tx.type === 'DEPOSIT' ? 'bg-green-500/20 text-green-400' :
                                        tx.type === 'WITHDRAWAL' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'
                                        }`}>
                                        {tx.type}
                                    </span>
                                </td>
                                <td className="p-4 text-right font-mono text-white">
                                    ${Number(tx.amount).toLocaleString()}
                                </td>
                                <td className="p-4 text-center">
                                    <span className={`flex items-center justify-center gap-1 ${tx.status === 'COMPLETED' ? 'text-green-500' :
                                        tx.status === 'FAILED' ? 'text-red-500' : 'text-yellow-500'
                                        }`}>
                                        {tx.status === 'PENDING' && <Clock size={14} />}
                                        {tx.status}
                                    </span>
                                </td>
                                <td className="p-4">
                                    {tx.status === 'PENDING' && (
                                        <div className="flex justify-center gap-2">
                                            <button
                                                onClick={() => updateStatus(tx.id, 'COMPLETED')}
                                                className="p-2 hover:bg-gray-700 rounded text-green-400" title="Approve"
                                            >
                                                <CheckCircle size={16} />
                                            </button>
                                            <button
                                                onClick={() => updateStatus(tx.id, 'FAILED')}
                                                className="p-2 hover:bg-gray-700 rounded text-red-400" title="Reject"
                                            >
                                                <XCircle size={16} />
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {transactions.length === 0 && (
                            <tr>
                                <td colSpan={6} className="p-8 text-center text-gray-600">
                                    No transactions found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
