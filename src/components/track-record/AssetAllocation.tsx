"use client";

import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

const data = [
    { name: 'XAUUSD (Gold)', value: 40, color: '#eab308' },
    { name: 'Forex Majors', value: 30, color: '#3b82f6' },
    { name: 'US Indices', value: 20, color: '#a855f7' },
    { name: 'Crypto Arb', value: 10, color: '#f97316' },
];

export default function AssetAllocation() {
    return (
        <div className="w-full h-[400px] bg-[#1e2329] rounded-xl border border-[#2b3139] p-6 flex flex-col">
            <div className="mb-2">
                <h3 className="text-lg font-bold text-white">Portfolio Composition</h3>
                <p className="text-xs text-gray-500">Current Asset Allocation</p>
            </div>
            <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{ backgroundColor: '#0b0e11', borderColor: '#2b3139', color: '#fff', borderRadius: '8px' }}
                            itemStyle={{ color: '#fff' }}
                            formatter={(value: number) => [`${value}%`, 'Allocation']}
                        />
                        <Legend
                            verticalAlign="bottom"
                            height={36}
                            iconType="circle"
                            formatter={(value, entry: any) => <span className="text-gray-300 text-sm ml-2">{value}</span>}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
