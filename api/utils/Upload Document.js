const cloudinary = require("cloudinary").v2;
const fs = require("fs");
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

// Function to determine the file type
const determineFileType = (mimeType) => {
  if (mimeType.includes("pdf")) return "PDF";
  if (mimeType.includes("msword") || mimeType.includes("wordprocessingml"))
    return "Word";
  if (mimeType.includes("spreadsheet") || mimeType.includes("excel"))
    return "Excel";
  if (mimeType.includes("csv")) return "CSV";
  return "Other";
};

// Function to upload files to Cloudinary
const uploadFiles = async (file, companyId, uploadedBy) => {
  try {
    if (!file || !file.path) {
      throw new Error("No file provided or file path is missing");
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      throw new Error(
        `File size exceeds the limit. File: ${file.originalname}`
      );
    }

    // Upload to Cloudinary using promise-based API
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload(
        file.path,
        {
          resource_type: "raw",
          public_id: `${companyId}/${uploadedBy}/${file.originalname}`,
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
    });

    // Remove the file from local storage after upload
    await fs.promises.unlink(file.path);

    const fileType = determineFileType(file.mimetype);

    return {
      url: result.secure_url,
      publicId: result.public_id,
      type: fileType,
      size: file.size,
      originalName: file.originalname,
      extension: file.originalname.split(".").pop(),
    };
  } catch (error) {
    console.error("Error in uploadFiles:", error);
    throw new Error(`Error uploading file: ${error.message}`);
  }
};

module.exports = {
  uploadFiles,
};
