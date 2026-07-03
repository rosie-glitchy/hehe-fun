import { supabase } from "./supabase";

export async function getWrapPopCount() {
  const { data, error } = await supabase
    .from("global_stats")
    .select("wrap_pop_count")
    .eq("id", 1)
    .single();

  if (error) throw error;

  return data.wrap_pop_count;
}

export async function addWrapPops(amount: number) {
  await fetch("/api/wrap-popv1",{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
    },
    body:JSON.stringify({
      amount,
    }),
  });
}

export async function getWrapPopV2Count(){

    const {data,error}=await supabase

    .from("global_stats")

    .select("wrap_pop_v2_count")

    .eq("id",1)

    .single();

    if(error) throw error;

    return data.wrap_pop_v2_count;

}

export async function addWrapPopV2(amount:number){

    await fetch("/api/wrap-popv2",{

        method:"POST",

        headers:{

            "Content-Type":"application/json",

        },

        body:JSON.stringify({

            amount,

        }),

    });

}

export async function getRippleCount(){

    const {data,error}=await supabase

    .from("global_stats")

    .select("ripple_count")

    .eq("id",1)

    .single();

    if(error) throw error;

    return data.ripple_count;

}

export async function addRipple(amount:number){

    await fetch("/api/ripple",{

        method:"POST",

        headers:{

            "Content-Type":"application/json",

        },

        body:JSON.stringify({

            amount,

        }),

    });

}
