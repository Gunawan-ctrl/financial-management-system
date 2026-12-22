import mongoose from "mongoose";
import type { AccountRecord } from "../types/account.ts";

const { Schema } = mongoose;

const AccountSchema = new Schema<AccountRecord>(
  {
    id: {
      type: String,
      unique: true,
    },
    type: {
      type: String,
      required: true,
    },
    name: {
      type: String,
      required: true,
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

export default mongoose.model<AccountRecord>("Account", AccountSchema);