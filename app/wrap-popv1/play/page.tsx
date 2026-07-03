"use client";

import BubbleGrid from "@/app/wrap-popv1/BubbleGrid";
import { useRouter } from "next/navigation";

export default function WrapPopPlayPage() {

    const router = useRouter();
    
    return <BubbleGrid />;
}