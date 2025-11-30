"use client";

import { useState, useEffect, useCallback } from "react";
import { Edit, Ban, CheckCircle } from "lucide-react";
import { User, Portfolio } from "@prisma/client";

type UserWithPortfolio = User & { portfolio: Portfolio | null };

export default function UserManagement() {
    const [users, setUsers] = useState<UserWithPortfolio[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = useCallback(async () => {
        const res = await fetch("/api/admin/users");
        if (res.ok) {
            const data = await res.json();
            setUsers(data);
        }
        setLoading(false);
    }, []);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchUsers();
    }, [fetchUsers]);

    const updateUser = async (id: string, updates: Record<string, unknown>) => {
        await fetch("/api/admin/users", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id, ...updates }),
        });
        fetchUsers(); // Refresh
    };

    if (loading) return <div className="p-8 text-white">Loading users...</div>;

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-8 text-white">User Control</h1>

            <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
                <table className="w-full text-left text-sm text-gray-400">
                    <thead className="bg-gray-800 text-gray-200 uppercase font-bold">
                        <tr>
                            <th className="p-4">User</th>
                            <th className="p-4">Role</th>
                            <th className="p-4">KYC Status</th>
                            <th className="p-4 text-right">Balance (USDT)</th>
                            <th className="p-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800">
                        {users.map((user) => (
                            <tr key={user.id} className="hover:bg-gray-800/50 transition-colors">
                                <td className="p-4">
                                    <div className="font-bold text-white">{user.name}</div>
                                    <div className="text-xs">{user.email}</div>
                                    <div className="text-xs font-mono text-gray-600">{user.id}</div>
                                </td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${user.role === 'ADMIN' ? 'bg-red-500/20 text-red-400' : 'bg-blue-500/20 text-blue-400'}`}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${user.kyc_status === 'VERIFIED' ? 'bg-green-500/20 text-green-400' :
                                        user.kyc_status === 'REJECTED' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                                        }`}>
                                        {user.kyc_status}
                                    </span>
                                </td>
                                <td className="p-4 text-right font-mono text-white">
                                    ${(user.portfolio?.balance_usdt || 0).toString()}
                                </td>
                                <td className="p-4">
                                    <div className="flex justify-center gap-2">
                                        <button
                                            onClick={() => {
                                                const newBalance = prompt("Enter new balance:", user.portfolio?.balance_usdt?.toString());
                                                if (newBalance) updateUser(user.id, { balance: parseFloat(newBalance) });
                                            }}
                                            className="p-2 hover:bg-gray-700 rounded text-blue-400" title="Edit Balance"
                                        >
                                            <Edit size={16} />
                                        </button>

                                        {user.kyc_status !== 'VERIFIED' && (
                                            <button
                                                onClick={() => updateUser(user.id, { kyc_status: 'VERIFIED' })}
                                                className="p-2 hover:bg-gray-700 rounded text-green-400" title="Approve KYC"
                                            >
                                                <CheckCircle size={16} />
                                            </button>
                                        )}

                                        <button className="p-2 hover:bg-gray-700 rounded text-red-400" title="Ban User">
                                            <Ban size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
