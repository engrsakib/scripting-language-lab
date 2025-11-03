import { connectDB } from "@/lib/db"
import Message from "@/lib/models/Message"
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

    // Get all unique conversations for the current user
    const messages = await Message.find({
      $or: [{ senderId: decoded.userId }, { receiverId: decoded.userId }],
    })
      .sort({ createdAt: -1 })
      .populate("senderId", "name email")
      .populate("receiverId", "name email")

    // Group messages by conversation
    const conversationsMap = new Map()

    messages.forEach((msg) => {
      const otherUserId =
        msg.senderId._id.toString() === decoded.userId ? msg.receiverId._id.toString() : msg.senderId._id.toString()

      if (!conversationsMap.has(otherUserId)) {
        const otherUser = msg.senderId._id.toString() === decoded.userId ? msg.receiverId : msg.senderId
        conversationsMap.set(otherUserId, {
          userId: otherUserId,
          userName: otherUser.name,
          userEmail: otherUser.email,
          lastMessage: msg.content,
          lastMessageTime: msg.createdAt,
          unreadCount: 0,
        })
      }

      // Count unread messages
      if (msg.receiverId._id.toString() === decoded.userId && !msg.isRead) {
        conversationsMap.get(otherUserId).unreadCount += 1
      }
    })

    const conversations = Array.from(conversationsMap.values()).sort(
      (a, b) => new Date(b.lastMessageTime) - new Date(a.lastMessageTime),
    )

    return NextResponse.json({ conversations }, { status: 200 })
  } catch (error) {
    console.error("Get conversations error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
