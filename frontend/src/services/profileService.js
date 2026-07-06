import { supabase } from "./supabase";

// ==============================
// Get Profile
// ==============================
export async function getProfile(id) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;

  return data;
}

// ==============================
// Create Profile
// ==============================
export async function createProfile(profile) {
  const { data, error } = await supabase
    .from("profiles")
    .insert(profile)
    .select()
    .single();

  if (error) throw error;

  return data;
}

// ==============================
// Update Profile
// ==============================
export async function updateProfile(id, updates) {
  const { data, error } = await supabase
    .from("profiles")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}