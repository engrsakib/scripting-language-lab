import { connectDB } from "@/lib/db"
import User from "@/lib/models/User"
import { verifyToken, getTokenFromCookie } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function GET(request) {
  try {
    await connectDB()
    const token = getTokenFromCookie(request.headers.get("cookie"))

    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const decoded = verifyToken(token)
    if (!decoded) {
      return NextResponse.json({ error: "Invalid token" }, { status: 401 })
    }

    const currentUser = await User.findById(decoded.userId)
    if (!currentUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const matches = await User.find({
      _id: { $ne: decoded.userId },
      $or: [
        {
          skillsKnown: { $in: currentUser.skillsWanted },
          skillsWanted: { $in: currentUser.skillsKnown },
        },
      ],
    }).select("-password")

    return NextResponse.json(matches, { status: 200 })
  } catch (error) {
    console.error("Matches error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
