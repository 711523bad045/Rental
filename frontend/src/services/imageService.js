import { supabase } from "./supabase";

export async function uploadRentalImages(rentalId, files) {
  const imageUrls = [];

  for (const file of files) {
    const fileName = `${rentalId}/${Date.now()}-${file.name}`;

    console.log("Uploading:", fileName);

    // Upload image to Storage
    const { data: uploadData, error: uploadError } =
      await supabase.storage
        .from("rental-images")
        .upload(fileName, file);

    if (uploadError) {
      console.error("UPLOAD ERROR:", uploadError);

      alert(
        JSON.stringify(
          {
            step: "Storage Upload",
            message: uploadError.message,
            error: uploadError,
          },
          null,
          2
        )
      );

      throw uploadError;
    }

    console.log("Upload Success:", uploadData);

    // Get Public URL
    const {
      data: { publicUrl },
    } = supabase.storage
      .from("rental-images")
      .getPublicUrl(fileName);

    console.log("Public URL:", publicUrl);

    // Save image URL in rental_images table
    const { data: imageRow, error: dbError } =
      await supabase
        .from("rental_images")
        .insert({
          rental_item_id: rentalId,   // ✅ FIXED
          image_url: publicUrl,
        })
        .select()
        .single();

    if (dbError) {
      console.error("DATABASE ERROR:", dbError);

      alert(
        JSON.stringify(
          {
            step: "Database Insert",
            message: dbError.message,
            error: dbError,
          },
          null,
          2
        )
      );

      throw dbError;
    }

    console.log("Image Saved:", imageRow);

    imageUrls.push(publicUrl);
  }

  return imageUrls;
}