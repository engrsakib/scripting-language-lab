import mongoose from "mongoose"

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      default: "",
    },
    category: {
      type: String,
      enum: ["Technology", "Language", "Art", "Music", "Sports", "Business", "Other"],
      default: "Other",
    },
    difficulty: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Beginner",
    },
  },
  { timestamps: true },
)

export default mongoose.models.Skill || mongoose.model("Skill", skillSchema)
