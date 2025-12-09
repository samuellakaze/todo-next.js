import { NextResponse } from "next/server";
import { queryOne } from "@/app/db";
import bcrypt from "bcrypt";

export async function POST(request: Request) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json({ message: "Missing email or password" }, { status: 400 });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await queryOne(
            "INSERT INTO userss (email, password) VALUES ($1, $2) RETURNING id, email",
            [email, hashedPassword]
        );

        return NextResponse.json({ ok: true, email: user.email }, { status: 200 });
    } catch (err: any) {
      
        if (err.code === "23505") {
            return NextResponse.json({ message: "Email already exists" }, { status: 400 });
        }
        return NextResponse.json({ message: err?.message ?? "Unknown error" }, { status: 500 });
    }
}

