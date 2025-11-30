
export interface DailyRecord {
    date: string;
    returnPct: number;
    pnl: number;
    balance: number;
    status: 'PROFIT' | 'LOSS' | 'NEUTRAL';
}

export interface MonthlyRecord {
    month: string;
    year: number;
    returnPct: number;
    pnl: number;
    days: DailyRecord[];
}

export interface YearlyRecord {
    year: number;
    returnPct: number;
    pnl: number;
    months: MonthlyRecord[];
}

export const generatePerformanceData = (startBalance: number = 10000): YearlyRecord[] => {
    const years = [2020, 2021, 2022, 2023, 2024, 2025];
    let currentBalance = startBalance;
    const data: YearlyRecord[] = [];

    years.forEach(year => {
        const yearlyData: YearlyRecord = {
            year,
            returnPct: 0,
            pnl: 0,
            months: []
        };

        let yearStartBalance = currentBalance;

        for (let month = 0; month < 12; month++) {
            // Skip future months if current year is 2025
            if (year === 2025 && month > new Date().getMonth()) break;

            const date = new Date(year, month, 1);
            const monthName = date.toLocaleString('default', { month: 'long' });
            const daysInMonth = new Date(year, month + 1, 0).getDate();

            const monthlyData: MonthlyRecord = {
                month: monthName,
                year,
                returnPct: 0,
                pnl: 0,
                days: []
            };

            let monthStartBalance = currentBalance;

            for (let day = 1; day <= daysInMonth; day++) {
                const currentDay = new Date(year, month, day);
                const dayOfWeek = currentDay.getDay();

                // Skip weekends
                if (dayOfWeek === 0 || dayOfWeek === 6) continue;

                // Generate random daily return (-1.5% to +3.5%)
                // Weighted slightly positive to ensure overall growth
                const volatility = Math.random();
                let dailyPct = 0;

                if (volatility > 0.7) {
                    // Big move
                    dailyPct = (Math.random() * 5) - 1.5; // -1.5% to 3.5%
                } else {
                    // Normal day
                    dailyPct = (Math.random() * 2) - 0.5; // -0.5% to 1.5%
                }

                // Occasional red days (force negative if random check hits)
                if (Math.random() > 0.75) {
                    dailyPct = -Math.abs(dailyPct);
                }

                const dailyPnl = currentBalance * (dailyPct / 100);
                currentBalance += dailyPnl;

                monthlyData.days.push({
                    date: currentDay.toISOString().split('T')[0],
                    returnPct: dailyPct,
                    pnl: dailyPnl,
                    balance: currentBalance,
                    status: dailyPct >= 0 ? 'PROFIT' : 'LOSS'
                });
            }

            // Calculate Monthly Totals
            monthlyData.pnl = currentBalance - monthStartBalance;
            monthlyData.returnPct = ((currentBalance - monthStartBalance) / monthStartBalance) * 100;

            yearlyData.months.push(monthlyData);
        }

        // Calculate Yearly Totals
        yearlyData.pnl = currentBalance - yearStartBalance;
        yearlyData.returnPct = ((currentBalance - yearStartBalance) / yearStartBalance) * 100;

        data.push(yearlyData);
    });

    return data.reverse(); // Newest first
};

export interface SimStats {
    totalReturn: string;
    winRate: string;
    profitFactor: string;
    avgMonthly: string;
}

export const calculateStats = (data: YearlyRecord[]): SimStats => {
    let totalDays = 0;
    let winningDays = 0;
    let grossProfit = 0;
    let grossLoss = 0;
    let totalMonthlyReturns = 0;
    let totalMonths = 0;

    // Flatten data to calculate aggregates
    data.forEach(year => {
        year.months.forEach(month => {
            totalMonthlyReturns += month.returnPct;
            totalMonths++;

            month.days.forEach(day => {
                totalDays++;
                if (day.pnl > 0) {
                    winningDays++;
                    grossProfit += day.pnl;
                } else {
                    grossLoss += Math.abs(day.pnl);
                }
            });
        });
    });

    const startBalance = 10000;
    // Calculate total return based on the very last balance of the most recent record vs start
    // The data is reversed (newest first), so data[0] is current year
    // We need to find the latest balance.
    let currentBalance = startBalance;
    if (data.length > 0 && data[0].months.length > 0) {
        const latestMonth = data[0].months[data[0].months.length - 1];
        if (latestMonth.days.length > 0) {
            currentBalance = latestMonth.days[latestMonth.days.length - 1].balance;
        }
    }

    const totalReturn = ((currentBalance - startBalance) / startBalance) * 100;
    const winRate = totalDays > 0 ? (winningDays / totalDays) * 100 : 0;
    const profitFactor = grossLoss > 0 ? grossProfit / grossLoss : 99.99;
    const avgMonthly = totalMonths > 0 ? totalMonthlyReturns / totalMonths : 0;

    return {
        totalReturn: `+${totalReturn.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`,
        winRate: `${winRate.toFixed(1)}%`,
        profitFactor: profitFactor.toFixed(2),
        avgMonthly: `+${avgMonthly.toFixed(1)}%`
    };
};

export interface EquityPoint {
    date: string;
    balance: number;
}

export const getEquityCurve = (data: YearlyRecord[]): EquityPoint[] => {
    const points: EquityPoint[] = [];
    // Data is reversed (newest first), so we need to iterate backwards or reverse it
    const chronologicalData = [...data].reverse();

    chronologicalData.forEach(year => {
        year.months.forEach(month => {
            month.days.forEach(day => {
                // Only add end-of-week or significant points to reduce chart load if needed, 
                // but for < 2000 points, recharts is fine.
                // Let's stick to daily for granular detail.
                points.push({
                    date: day.date,
                    balance: day.balance
                });
            });
        });
    });

    return points;
};

export interface DrawdownPoint {
    date: string;
    drawdown: number;
}

export const getDrawdownCurve = (data: YearlyRecord[]): DrawdownPoint[] => {
    const points: DrawdownPoint[] = [];
    const chronologicalData = [...data].reverse();

    let peak = 0;

    chronologicalData.forEach(year => {
        year.months.forEach(month => {
            month.days.forEach(day => {
                if (day.balance > peak) {
                    peak = day.balance;
                }

                const drawdown = ((day.balance - peak) / peak) * 100;

                points.push({
                    date: day.date,
                    drawdown: drawdown
                });
            });
        });
    });

    return points;
};
