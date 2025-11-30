"use client";

import { YearlyRecord } from '@/lib/performance-sim';

interface MonthlyHeatmapProps {
    data: YearlyRecord[];
}

export default function MonthlyHeatmap({ data }: MonthlyHeatmapProps) {
    const months = [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    // Helper to get color based on return
    const getColor = (val: number) => {
        if (val === 0) return 'bg-[#2b3139] text-gray-500';
        if (val > 0) {
            if (val > 10) return 'bg-green-500 text-black font-bold';
            if (val > 5) return 'bg-green-600 text-white';
            return 'bg-green-900/50 text-green-400';
        } else {
            if (val < -5) return 'bg-red-600 text-white';
            return 'bg-red-900/50 text-red-400';
        }
    };

    return (
        <div className="w-full bg-[#1e2329] rounded-xl border border-[#2b3139] p-6 overflow-x-auto">
            <div className="mb-6">
                <h3 className="text-lg font-bold text-white">Monthly Performance Matrix</h3>
                <p className="text-xs text-gray-500">Net returns per month (%)</p>
            </div>

            <table className="w-full text-sm text-center border-collapse min-w-[800px]">
                <thead>
                    <tr>
                        <th className="p-2 text-left text-gray-400 font-normal">Year</th>
                        {months.map(m => (
                            <th key={m} className="p-2 text-gray-400 font-normal">{m.substring(0, 3)}</th>
                        ))}
                        <th className="p-2 text-right text-gray-400 font-bold">YTD</th>
                    </tr>
                </thead>
                <tbody className="space-y-2">
                    {data.map((year) => (
                        <tr key={year.year} className="border-b border-[#2b3139] last:border-0 hover:bg-[#2b3139]/50 transition-colors">
                            <td className="p-3 text-left font-bold text-white">{year.year}</td>
                            {months.map((monthName) => {
                                const monthData = year.months.find(m => m.month === monthName);
                                const val = monthData ? monthData.returnPct : 0;
                                // Don't show 0.00% for future months
                                const isFuture = val === 0 && year.year === new Date().getFullYear() && months.indexOf(monthName) > new Date().getMonth();

                                return (
                                    <td key={monthName} className="p-1">
                                        <div className={`rounded py-1.5 px-1 ${isFuture ? 'opacity-30' : ''} ${getColor(val)}`}>
                                            {isFuture ? '-' : `${val > 0 ? '+' : ''}${val.toFixed(2)}%`}
                                        </div>
                                    </td>
                                );
                            })}
                            <td className={`p-3 text-right font-bold ${year.returnPct >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                {year.returnPct > 0 ? '+' : ''}{year.returnPct.toFixed(2)}%
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
