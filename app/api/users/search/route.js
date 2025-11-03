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

    const { searchParams } = new URL(request.url)
    const query = searchParams.get("q") || ""
    const skill = searchParams.get("skill") || ""

    const filter = {
      _id: { $ne: decoded.userId },
    }

    if (query) {
      filter.$or = [
        { name: { $regex: query, $options: "i" } },
        { bio: { $regex: query, $options: "i" } },
        { skillsKnown: { $regex: query, $options: "i" } },
      ]
    }

    if (skill) {
      filter.$or = filter.$or || []
      filter.$or.push({ skillsKnown: { $regex: skill, $options: "i" } })
    }

    const users = await User.find(filter).select("-password").limit(50)

    return NextResponse.json({ users }, { status: 200 })
  } catch (error) {
    console.error("Search error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
