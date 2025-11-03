import { connectDB } from "@/lib/db"
import VerifiedBadge from "@/lib/models/VerifiedBadge"
import Review from "@/lib/models/Review"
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

    const { userId, skillId } = await request.json()

    if (!userId || !skillId) {
      return NextResponse.json({ error: "Missing userId or skillId" }, { status: 400 })
    }

    // Get reviews for this user and skill
    const reviews = await Review.find({
      revieweeId: userId,
      skillTaught: skillId,
    })

    if (reviews.length === 0) {
      return NextResponse.json({ error: "No reviews found for this skill" }, { status: 400 })
    }

    // Calculate average rating
    const averageRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length

    // Determine verification level based on rating and review count
    let verificationLevel = "bronze"
    if (reviews.length >= 10 && averageRating >= 4.5) {
      verificationLevel = "gold"
    } else if (reviews.length >= 5 && averageRating >= 4.0) {
      verificationLevel = "silver"
    }

    // Check if badge already exists
    let badge = await VerifiedBadge.findOne({ userId, skillId })

    if (badge) {
      badge.sessionsCompleted = reviews.length
      badge.averageRating = averageRating
      badge.verificationLevel = verificationLevel
      badge.isVerified = true
    } else {
      badge = new VerifiedBadge({
        userId,
        skillId,
        verificationLevel,
        sessionsCompleted: reviews.length,
        averageRating,
        isVerified: true,
      })
    }

    await badge.save()
    await badge.populate("skillId", "name category")

    return NextResponse.json({ badge }, { status: 200 })
  } catch (error) {
    console.error("Award badge error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
