import e from "express";
import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required"],
      trim: true,
    },
    author: {
      type: String,
      required: [true, "Author is required"],
      trim: true,
    },
    description: {
      type: String,
      default: "",
      trim: true,
    },
    genre: {
      type: String,
      default: "",
      trim: true,
      enum: ["Fiction", "Non-Fiction", "Science Fiction", "Fantasy", "Biography", "History", "Mystery", "Romance", "Other"],
    },
    imageUrl: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Book", bookSchema);
