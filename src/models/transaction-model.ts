import mongoose from "mongoose";
import type { TransactionRecord } from "../types/transaction.ts";

const { Schema } = mongoose;

const transactionSchema = new Schema<TransactionRecord>(
  {
    id: {
      type: String,
    },
    name: {
      type: String,
      required: true,
      unique: true,
    },
    categoryId: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model<TransactionRecord>("Transaction", transactionSchema);