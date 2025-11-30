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
        const pools = await prisma.pool.findMany();
        return NextResponse.json(pools);
    } catch {
        return NextResponse.json({ error: "Failed to fetch pools" }, { status: 500 });
    }
}

export async function PATCH(req: Request) {
    if (!(await checkAdmin())) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const { id, apy_daily, tvl } = await req.json();

        const pool = await prisma.pool.update({
            where: { id },
            data: {
                apy_daily,
                tvl,
            },
        });

        return NextResponse.json(pool);
    } catch {
        return NextResponse.json({ error: "Failed to update pool" }, { status: 500 });
    }
}
