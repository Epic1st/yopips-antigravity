import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function checkAdmin() {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "ADMIN") {
        return false;
    }
    return true;
}

export async function GET() {
    if (!(await checkAdmin())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const transactions = await prisma.transaction.findMany({
            include: { user: true },
            orderBy: { created_at: "desc" },
        });
        return NextResponse.json(transactions);
    } catch {
        return NextResponse.json({ error: "Failed to fetch transactions" }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    if (!(await checkAdmin())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { id, status } = await req.json();

        const transaction = await prisma.transaction.update({
            where: { id },
            data: { status },
        });

        // If approved deposit, update user balance
        if (status === 'COMPLETED' && transaction.type === 'DEPOSIT') {
            await prisma.portfolio.update({
                where: { user_id: transaction.user_id },
                data: {
                    balance_usdt: { increment: transaction.amount },
                    total_deposited: { increment: transaction.amount }
                }
            });
        }

        // If approved withdrawal, update user balance (deduct)
        // Note: Usually we deduct on request, but for simplicity we might verify here.
        // Let's assume deduction happened on request (pending), so we just mark complete.
        // Or if we deduct here:
        if (status === 'COMPLETED' && transaction.type === 'WITHDRAWAL') {
            await prisma.portfolio.update({
                where: { user_id: transaction.user_id },
                data: {
                    total_withdrawn: { increment: transaction.amount }
                }
            });
        }

        return NextResponse.json(transaction);
    } catch {
        return NextResponse.json({ error: "Failed to update transaction" }, { status: 500 });
    }
}
