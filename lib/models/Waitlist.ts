// Commented out - MongoDB no longer needed
// This file has been replaced with Google Sheets integration

/*
import mongoose, { Schema, Document } from "mongoose";

export interface IWaitlistEntry extends Document {
  name: string;
  email: string;
  phone: string;
  createdAt: Date;
}

const WaitlistSchema = new Schema<IWaitlistEntry>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
      match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent model recompilation in development
let Waitlist: mongoose.Model<IWaitlistEntry>;

try {
  Waitlist = mongoose.model<IWaitlistEntry>("Waitlist");
} catch {
  Waitlist = mongoose.model<IWaitlistEntry>("Waitlist", WaitlistSchema);
}

export default Waitlist;
*/

// Note: MongoDB models are no longer used. See lib/google-sheets.ts for the new implementation.
