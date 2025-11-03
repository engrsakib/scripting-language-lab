import { connectDB } from "@/lib/db"
import User from "@/lib/models/User"
import { NextResponse } from "next/server"

export async function GET(request, { params }) {
  try {
    await connectDB()
    const { id } = params

    const user = await User.findById(id).select("-password")
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    return NextResponse.json(user, { status: 200 })
  } catch (error) {
    console.error("Get user error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
