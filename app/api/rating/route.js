import { connectDB } from "@/lib/db"
import User from "@/lib/models/User"
import { verifyToken, getTokenFromCookie } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function POST(request) {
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

    const { userId, rating } = await request.json()

    if (!userId || !rating || rating < 1 || rating > 5) {
      return NextResponse.json({ error: "Invalid rating data" }, { status: 400 })
    }

    const user = await User.findById(userId)
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const existingRating = user.ratedBy.find((r) => r.userId === decoded.userId.toString())

    if (existingRating) {
      existingRating.rating = rating
    } else {
      user.ratedBy.push({
        userId: decoded.userId.toString(),
        rating,
      })
    }

    const totalRating = user.ratedBy.reduce((sum, r) => sum + r.rating, 0)
    user.rating = totalRating / user.ratedBy.length

    await user.save()

    return NextResponse.json({ message: "Rating submitted", user }, { status: 200 })
  } catch (error) {
    console.error("Rating error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
