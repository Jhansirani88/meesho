import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "demo",
  api_key: process.env.CLOUDINARY_API_KEY || "1234567890",
  api_secret: process.env.CLOUDINARY_API_SECRET || "secret",
  secure: true,
});

export async function uploadImageToCloudinary(fileBase64OrUrl: string, folder = "meesho-products"): Promise<string> {
  try {
    // If it's already a http/https URL, return as is
    if (fileBase64OrUrl.startsWith("http://") || fileBase64OrUrl.startsWith("https://")) {
      return fileBase64OrUrl;
    }

    const result = await cloudinary.uploader.upload(fileBase64OrUrl, {
      folder,
      resource_type: "auto",
    });
    return result.secure_url;
  } catch (error) {
    console.error("Cloudinary upload failed:", error);
    // If upload fails (e.g. invalid demo credentials), fallback gracefully to provided string or a default clean placeholder image
    if (fileBase64OrUrl.startsWith("data:image")) {
      return "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80";
    }
    return fileBase64OrUrl;
  }
}

export default cloudinary;
