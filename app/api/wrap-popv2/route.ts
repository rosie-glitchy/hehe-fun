import { NextResponse } from "next/server";
import { admin } from "@/lib/admin";

export async function POST(request: Request){

    const { amount } = await request.json();

    await admin.rpc("increment_wrap_pop_v2",{

        amount,

    });

    return NextResponse.json({

        success:true,

    });

}