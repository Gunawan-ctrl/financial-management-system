import mongoose from "mongoose";
import type { TransactionRecord } from "../types/transaction.ts";

const { Schema } = mongoose;

const transactionSchema = new Schema<TransactionRecord>(
  {
    id: {
      type: String,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    categoryId: {
      type: String,
      required: true,
    },
    accountId: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    note: {
      type: String,
    },
    description: {
      type: String,
    }
  },
  { timestamps: true }
);

export default mongoose.model<TransactionRecord>("Transaction", transactionSchema);