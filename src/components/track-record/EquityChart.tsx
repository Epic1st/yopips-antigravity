"use client";

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { EquityPoint } from '@/lib/performance-sim';

interface EquityChartProps {
    data: EquityPoint[];
}

export default function EquityChart({ data }: EquityChartProps) {
    return (
        <div className="w-full h-[400px] bg-[#1e2329] rounded-xl border border-[#2b3139] p-4">
            <div className="mb-4 flex justify-between items-center">
                <h3 className="text-lg font-bold text-white">Equity Growth Curve</h3>
                <div className="text-xs text-gray-500">2020 - 2025</div>
            </div>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0ecb81" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#0ecb81" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2b3139" vertical={false} />
                    <XAxis
                        dataKey="date"
                        tick={{ fill: '#848e9c', fontSize: 12 }}
                        tickFormatter={(str) => {
                            const date = new Date(str);
                            return `${date.getFullYear()}`;
                        }}
                        minTickGap={50}
                        axisLine={false}
                        tickLine={false}
                    />
                    <YAxis
                        tick={{ fill: '#848e9c', fontSize: 12 }}
                        tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                        axisLine={false}
                        tickLine={false}
                        domain={['dataMin', 'dataMax']}
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#0b0e11', borderColor: '#2b3139', color: '#fff' }}
                        itemStyle={{ color: '#0ecb81' }}
                        formatter={(value: number) => [`$${value.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, 'Balance']}
                        labelFormatter={(label) => new Date(label).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    />
                    <Area
                        type="monotone"
                        dataKey="balance"
                        stroke="#0ecb81"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorBalance)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
