import { NextResponse } from "next/server";
import { admin } from "@/app/lib/admin";

export async function POST(request: Request) {

    const { amount } = await request.json();

    await admin.rpc("increment_wrap_pop", {
            amount,
    });

    return NextResponse.json({
        success: true,
    });
}