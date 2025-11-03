import { connectDB } from "@/lib/db"
import Connection from "@/lib/models/Connection"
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

    const connections = await Connection.find({
      $or: [{ userId: decoded.userId }, { connectedUserId: decoded.userId }],
    })
      .populate("userId", "name email")
      .populate("connectedUserId", "name email")
      .populate("skillExchanged.skillOffered", "name")
      .populate("skillExchanged.skillRequested", "name")
      .sort({ createdAt: -1 })

    return NextResponse.json({ connections }, { status: 200 })
  } catch (error) {
    console.error("Get connections error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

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

    const { connectedUserId, skillOfferedId, skillRequestedId } = await request.json()

    if (!connectedUserId) {
      return NextResponse.json({ error: "Missing connectedUserId" }, { status: 400 })
    }

    // Check if connection already exists
    const existingConnection = await Connection.findOne({
      $or: [
        { userId: decoded.userId, connectedUserId },
        { userId: connectedUserId, connectedUserId: decoded.userId },
      ],
    })

    if (existingConnection) {
      return NextResponse.json({ error: "Connection already exists" }, { status: 400 })
    }

    const connection = new Connection({
      userId: decoded.userId,
      connectedUserId,
      skillExchanged: {
        skillOffered: skillOfferedId,
        skillRequested: skillRequestedId,
      },
      status: "pending",
    })

    await connection.save()
    await connection.populate("userId", "name email")
    await connection.populate("connectedUserId", "name email")

    return NextResponse.json({ connection }, { status: 201 })
  } catch (error) {
    console.error("Create connection error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
