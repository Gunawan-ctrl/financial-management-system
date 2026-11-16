import mongoose from "mongoose";
import type { CategoryRecord } from "../types/category.ts";

const { Schema } = mongoose;

const CategorySchema = new Schema<CategoryRecord>(
  {
    id: {
      type: String,
    },
    type: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      type: String,
    },
    amount: {
      type: Number,
    },
  },
  { timestamps: true }
);

export default mongoose.model<CategoryRecord>("Category", CategorySchema);