import cloudinary from "../helper/upload.js";
import { ALL_Gallery } from "../models/gallery.model.js";
import fs from "fs";



//  Upload Gallery
export const UploadGallery = async (req, res) => {
  try {
    console.log("File info:", req.file);

    const file = req.file;
    const { title, description } = req.body;

    //  validate file
    if (!req.file || !req.file.path) {
      return res.status(400).json({ message: "File is required" });
    }

    const result = await cloudinary.uploader.upload(file.path, {
      folder: "gallery",
    });
    // delete the local temp file
    fs.unlink(file.path, (err) => {
      if (err) console.error("Failed to delete temp file:", err);
    });

    const newGalleryItem = await ALL_Gallery.create({
      title,
      description,
      imgUrl: result.secure_url,
      public_id: result.public_id,
    });

    res.status(200).json({
      message: "Gallery item uploaded successfully",
      data: newGalleryItem,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

//  Fetch all Gallery items
export const AllGallery = async (req, res) => {
  try {
    const galleryItems = await ALL_Gallery.find();
    console.log(galleryItems);
    res.status(200).json({
      message: "Gallery items fetched successfully",
      data: galleryItems,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Delete a Gallery item
export const DeleteGallery = async (req, res) => {
    try {
   const { id } = req.params;
    const galleryItem = await ALL_Gallery.findById(id);
    if (!galleryItem) {
      return res.status(404).json({ message: "Gallery item not found" });
    }
    
    //  Delete image from cloudinary
    await cloudinary.uploader.destroy(galleryItem.public_id);
    await ALL_Gallery.findByIdAndDelete(id);

    res.status(200).json({
      message: "Gallery item deleted successfully",
    });
        
    } catch (error) {
        console.error(error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
        
    });
    }
};
