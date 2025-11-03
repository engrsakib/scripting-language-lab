import mongoose from "mongoose"

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
    },
    bio: {
      type: String,
      default: "",
    },
    skillsKnown: [String],
    skillsWanted: [String],
    rating: {
      type: Number,
      default: 0,
    },
    ratedBy: [
      {
        userId: String,
        rating: Number,
      },
    ],
  },
  { timestamps: true },
)

export default mongoose.models.User || mongoose.model("User", userSchema)
