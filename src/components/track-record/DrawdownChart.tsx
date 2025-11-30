"use client";

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, ReferenceLine } from 'recharts';
import { DrawdownPoint } from '@/lib/performance-sim';

interface DrawdownChartProps {
    data: DrawdownPoint[];
}

export default function DrawdownChart({ data }: DrawdownChartProps) {
    return (
        <div className="w-full h-[300px] bg-[#1e2329] rounded-xl border border-[#2b3139] p-4">
            <div className="mb-4 flex justify-between items-center">
                <h3 className="text-lg font-bold text-white">Drawdown Analysis</h3>
                <div className="text-xs text-gray-500">Peak-to-Valley Decline (%)</div>
            </div>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorDrawdown" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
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
                        tickFormatter={(value) => `${value.toFixed(1)}%`}
                        axisLine={false}
                        tickLine={false}
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#0b0e11', borderColor: '#2b3139', color: '#fff' }}
                        itemStyle={{ color: '#ef4444' }}
                        formatter={(value: number) => [`${value.toFixed(2)}%`, 'Drawdown']}
                        labelFormatter={(label) => new Date(label).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
                    />
                    <Area
                        type="monotone"
                        dataKey="drawdown"
                        stroke="#ef4444"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorDrawdown)"
                    />
                    <ReferenceLine y={0} stroke="#2b3139" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}
