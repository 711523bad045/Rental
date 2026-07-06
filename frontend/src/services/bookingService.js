import { supabase } from "./supabase";

// ==============================
// Create Booking
// ==============================
export async function createBooking(booking) {
  const { data, error } = await supabase
    .from("bookings")
    .insert([
      {
        customer_id: booking.customer_id,
        merchant_id: booking.merchant_id,
        rental_item_id: booking.rental_item_id,
        start_date: booking.start_date,
        end_date: booking.end_date,
        total_price: booking.total_price,
        status: booking.status || "pending",
      },
    ])
    .select()
    .single();

  if (error) throw error;

  return data;
}

// ==============================
// Customer Bookings
// ==============================
export async function getCustomerBookings(userId) {
  const { data, error } = await supabase
    .from("bookings")
    .select(`
      *,
      rental_items(
        *,
        rental_images(*)
      )
    `)
    .eq("customer_id", userId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

// ==============================
// Merchant Bookings
// ==============================
export async function getMerchantBookings(merchantId) {
  const { data: bookings, error } = await supabase
    .from("bookings")
    .select("*")
    .eq("merchant_id", merchantId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  if (!bookings || bookings.length === 0) {
    return [];
  }

  const result = [];

  for (const booking of bookings) {
    // Rental
    const { data: rental } = await supabase
      .from("rental_items")
      .select(`
        *,
        rental_images(
          image_url
        )
      `)
      .eq("id", booking.rental_item_id)
      .single();

    // Customer Profile
    const { data: customer } = await supabase
      .from("profiles")
      .select(`
        id,
        full_name,
        email,
        phone,
        address,
        latitude,
        longitude
      `)
      .eq("id", booking.customer_id)
      .single();

    result.push({
      ...booking,
      rental_items: rental,
      profiles: customer,
    });
  }

  return result;
}

// ==============================
// Update Booking Status
// ==============================
export async function updateBookingStatus(id, status) {
  const { error } = await supabase
    .from("bookings")
    .update({ status })
    .eq("id", id);

  if (error) throw error;

  return true;
}

// ==============================
// Cancel Booking
// ==============================
export async function cancelBooking(id) {
  const { data, error } = await supabase
    .from("bookings")
    .update({
      status: "cancelled",
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return data;
}