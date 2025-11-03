import mongoose from "mongoose"

let isConnected = false

export async function connectDB() {
  if (isConnected) {
    console.log("Already connected to MongoDB")
    return
  }

  try {
    const conn = await mongoose.connect(process.env.MONGODB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    })

    isConnected = true
    console.log("MongoDB connected successfully")
    return conn
  } catch (error) {
    console.error("MongoDB connection error:", error)
    throw error
  }
}

export async function disconnectDB() {
  if (!isConnected) return
  await mongoose.disconnect()
  isConnected = false
}
