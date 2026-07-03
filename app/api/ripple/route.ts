import { NextResponse } from "next/server";
import { admin } from "@/lib/admin";

export async function POST(request: Request){

    const { amount } = await request.json();

    await admin.rpc("increment_ripple",{

        amount,

    });

    return NextResponse.json({

        success:true,

    });

}