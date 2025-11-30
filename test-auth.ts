import { prisma } from "./src/lib/prisma";
import { compare } from "bcryptjs";

async function main() {
    const email = "test@yopips.com";
    const password = "password123";

    console.log(`Testing auth for ${email}...`);

    const user = await prisma.user.findUnique({
        where: { email },
    });

    if (!user) {
        console.log("User not found!");
        return;
    }

    console.log("User found:", user.id, user.role);
    console.log("Hash:", user.password_hash);

    const isValid = await compare(password, user.password_hash);
    console.log("Password valid:", isValid);
}

main()
    .catch((e) => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
