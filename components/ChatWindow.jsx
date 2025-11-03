"use client"

import { useState, useEffect, useRef } from "react"

export default function ChatWindow({ userId, userName, onClose }) {
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState("")
  const [loading, setLoading] = useState(true)
  const [sending, setSending] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    fetchMessages()
    const interval = setInterval(fetchMessages, 2000)
    return () => clearInterval(interval)
  }, [userId])

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  const fetchMessages = async () => {
    try {
      const res = await fetch(`/api/messages?userId=${userId}`)
      if (res.ok) {
        const data = await res.json()
        setMessages(data.messages || [])
      }
    } catch (error) {
      console.error("Error fetching messages:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!newMessage.trim()) return

    try {
      setSending(true)
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          receiverId: userId,
          content: newMessage,
        }),
      })

      if (res.ok) {
        setNewMessage("")
        await fetchMessages()
      }
    } catch (error) {
      console.error("Error sending message:", error)
    } finally {
      setSending(false)
    }
  }

  const handleMarkAsRead = async (messageId) => {
    try {
      await fetch(`/api/messages/${messageId}`, {
        method: "PATCH",
      })
    } catch (error) {
      console.error("Error marking message as read:", error)
    }
  }

  if (loading) {
    return (
      <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Loading...</h5>
            </div>
            <div className="modal-body text-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Chat with {userName}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body" style={{ height: "400px", overflowY: "auto" }}>
            {messages.length === 0 ? (
              <div className="text-center text-muted py-5">
                <p>No messages yet. Start the conversation!</p>
              </div>
            ) : (
              <div>
                {messages.map((msg) => {
                  const isOwn = msg.senderId._id === userId ? false : true
                  if (!msg.isRead && !isOwn) {
                    handleMarkAsRead(msg._id)
                  }

                  return (
                    <div key={msg._id} className={`mb-3 d-flex ${isOwn ? "justify-content-end" : ""}`}>
                      <div
                        className={`p-3 rounded ${isOwn ? "bg-primary text-white" : "bg-light text-dark"}`}
                        style={{ maxWidth: "70%" }}
                      >
                        <p className="mb-1">{msg.content}</p>
                        <small className={isOwn ? "text-white-50" : "text-muted"}>
                          {new Date(msg.createdAt).toLocaleTimeString()}
                        </small>
                      </div>
                    </div>
                  )
                })}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          <div className="modal-footer">
            <form onSubmit={handleSendMessage} className="w-100 d-flex gap-2">
              <input
                type="text"
                className="form-control"
                placeholder="Type a message..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                disabled={sending}
              />
              <button type="submit" className="btn btn-primary" disabled={sending || !newMessage.trim()}>
                {sending ? "Sending..." : "Send"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
