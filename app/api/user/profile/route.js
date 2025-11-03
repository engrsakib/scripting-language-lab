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

    const user = await User.findById(decoded.userId).select("-password")
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json(user, { status: 200 })
  } catch (error) {
    console.error("Profile error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request) {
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

    const { name, bio, skillsKnown, skillsWanted } = await request.json()

    const user = await User.findByIdAndUpdate(
      decoded.userId,
      {
        ...(name && { name }),
        ...(bio !== undefined && { bio }),
        ...(skillsKnown && { skillsKnown }),
        ...(skillsWanted && { skillsWanted }),
      },
      { new: true },
    ).select("-password")

    return NextResponse.json(user, { status: 200 })
  } catch (error) {
    console.error("Update profile error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
