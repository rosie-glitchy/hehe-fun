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
  await fetch("/api/wrap-pop",{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
    },
    body:JSON.stringify({
      amount,
    }),
  });
}