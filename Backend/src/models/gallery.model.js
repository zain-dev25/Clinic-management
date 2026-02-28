import mongoose from "mongoose";
const galleryScheema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  imgUrl: {
    type: String,
    required: true,
  },
  public_id: {
    type: String,
    required: true,
  },
}, { timestamps: true });

export const ALL_Gallery = mongoose.model("Gallery", galleryScheema);