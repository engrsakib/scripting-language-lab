import { connectDB } from "@/lib/db"
import VerifiedBadge from "@/lib/models/VerifiedBadge"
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

    const { searchParams } = new URL(request.url)
    const userId = searchParams.get("userId") || decoded.userId

    const badges = await VerifiedBadge.find({ userId }).populate("skillId", "name category").sort({ createdAt: -1 })

    return NextResponse.json({ badges }, { status: 200 })
  } catch (error) {
    console.error("Get badges error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
