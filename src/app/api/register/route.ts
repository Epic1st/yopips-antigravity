import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
    try {
        const { email, password, name } = await req.json();

        if (!email || !password) {
            return NextResponse.json(
                { message: "Missing required fields" },
                { status: 400 }
            );
        }

        const exists = await prisma.user.findUnique({
            where: {
                email,
            },
        });

        if (exists) {
            return NextResponse.json(
                { message: "User already exists" },
                { status: 400 }
            );
        }

        const password_hash = await hash(password, 10);

        const user = await prisma.user.create({
            data: {
                email,
                password_hash,
                name,
                portfolio: {
                    create: {
                        balance_usdt: 0,
                    },
                },
            },
        });

        return NextResponse.json({
            id: user.id,
            email: user.email,
            name: user.name,
        });
    } catch (error) {
        console.error("Registration Error:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
