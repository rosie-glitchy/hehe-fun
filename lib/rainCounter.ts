import { supabase } from "@/lib/supabase";

export async function addPeacefulMinutes(minutes:number){

    const { data } = await supabase

        .from("global_counter")

        .select("peaceful_minutes")

        .eq("id",1)

        .single();

    if(!data) return;

    await supabase

        .from("global_counter")

        .update({

            peaceful_minutes:

                data.peaceful_minutes + minutes,

        })

        .eq("id",1);

}