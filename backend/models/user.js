import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      lowercase: true,
      unique: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },

    favourite: [
      {
        date: String,
        title: String,
        url: String,
        thumbnail_url: String,
        fullUrl: String,
        media_type: String,
        addedAt: { type: Date, default: Date.now },
      },
    ],
    isVerified: {
      type: Boolean,
      default: false,
    },

    subscribed: {
      type: Boolean,
      default: false,
    },
    subscribedAt: {
      type: Date,
    },
    emailCount: {
      type: Number,
      default: 0,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Apoduser", userSchema);
