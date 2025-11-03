import { connectDB } from "@/lib/db"
import Connection from "@/lib/models/Connection"
import { verifyToken, getTokenFromCookie } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function PATCH(request, { params }) {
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

    const { id } = params
    const { status } = await request.json()

    if (!["accepted", "rejected", "completed"].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 })
    }

    const connection = await Connection.findById(id)

    if (!connection) {
      return NextResponse.json({ error: "Connection not found" }, { status: 404 })
    }

    // Only the receiver can accept/reject
    if (connection.connectedUserId.toString() !== decoded.userId) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    connection.status = status
    if (status === "accepted") {
      connection.sessionCount = 1
    }

    await connection.save()

    return NextResponse.json({ connection }, { status: 200 })
  } catch (error) {
    console.error("Update connection error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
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

    const { id } = params
    const connection = await Connection.findById(id)

    if (!connection) {
      return NextResponse.json({ error: "Connection not found" }, { status: 404 })
    }

    // Only the initiator can delete
    if (connection.userId.toString() !== decoded.userId) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    await Connection.findByIdAndDelete(id)

    return NextResponse.json({ message: "Connection deleted" }, { status: 200 })
  } catch (error) {
    console.error("Delete connection error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
