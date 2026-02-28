import cloudinary from "../helper/upload.js";
import fs from "fs";
import { ALL_Banner } from "../models/banner.model.js";

// Upload a banner
export default async function uploadBanner(req, res) {
  try {
    console.log("File info:", req.file);

    const file = req.file;
    const { bannerName } = req.body;

    //  validate file
    if (!req.file || !req.file.path) {
      return res.status(400).json({ message: "File is required" });
    }

    const result = await cloudinary.uploader.upload(file.path, {
      folder: "banners",
    });
    // delete the local temp file
    fs.unlink(file.path, (err) => {
      if (err) console.error("Failed to delete temp file:", err);
    });

    const newBanner = await ALL_Banner.create({
      bannerName,
      url: result.secure_url,
      public_id: result.public_id,
    });

    res.status(200).json({
      message: "Banner uploaded successfully",
      data: newBanner,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
}


//  Fetch all banners
export const getAllBanners = async (req, res) => {
  try {
    const banners = await ALL_Banner.find();
    console.log(banners)
    res.status(200).json({
      message: "Banners fetched successfully",
      data: banners,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
}


// Delete a banner
export const deleteBanner = async (req, res) => {
  try {
    const { id } = req.params;
    const banner = await ALL_Banner.findById(id);
    if (!banner) {
      return res.status(404).json({ message: "Banner not found" });
    }

    await cloudinary.uploader.destroy(banner.public_id);
    await ALL_Banner.findByIdAndDelete(id);

    res.status(200).json({
      message: "Banner deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
}