"use client";

import { useRouter } from "next/navigation";
import BubbleGrid2 from "../BubbleGrid2";

export default function WrapPopPlayPage() {

    const router = useRouter();
    
    return <BubbleGrid2 />;
}