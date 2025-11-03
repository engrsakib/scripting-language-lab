import mongoose from "mongoose"

const connectionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    connectedUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    skillExchanged: {
      skillOffered: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Skill",
      },
      skillRequested: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Skill",
      },
    },
    status: {
      type: String,
      enum: ["pending", "accepted", "completed", "rejected"],
      default: "pending",
    },
    sessionCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
)

export default mongoose.models.Connection || mongoose.model("Connection", connectionSchema)
