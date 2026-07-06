import { supabase } from "./supabase";

// Create Rental
export async function createRental(item) {
  const { data, error } = await supabase
    .from("rental_items")
    .insert(item)
    .select()
    .single();

  if (error) throw error;

  return data;
}

// Get All Rentals
export async function getAllRentals() {
  const { data, error } = await supabase
    .from("rental_items")
    .select(`
      *,
      rental_images (
        image_url
      )
    `)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

// Get Rentals of Logged-in Merchant
export async function getMerchantRentals(merchantId) {
  const { data, error } = await supabase
    .from("rental_items")
    .select(`
      *,
      rental_images (
        image_url
      )
    `)
    .eq("merchant_id", merchantId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

// Get Single Rental
export async function getRentalById(id) {
  const { data, error } = await supabase
    .from("rental_items")
    .select(`
      *,
      rental_images (
        image_url
      )
    `)
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
}

// Update Rental
export async function updateRental(id, updates) {
  const { data, error } = await supabase
    .from("rental_items")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}

// Delete Rental
export async function deleteRental(id) {
  const { error } = await supabase
    .from("rental_items")
    .delete()
    .eq("id", id);

  if (error) throw error;

  return true;
}