import { supabase } from "./supabase";

export async function getMerchantProfile(userId) {
  const { data, error } = await supabase
    .from("merchant_profiles")
    .select("*")
    .eq("user_id", userId)
    .limit(1);

  if (error) throw error;

  return data.length ? data[0] : null;
}

export async function createMerchantProfile(profile) {
  const { data, error } = await supabase
    .from("merchant_profiles")
    .insert(profile)
    .select()
    .single();

  if (error) throw error;

  return data;
}