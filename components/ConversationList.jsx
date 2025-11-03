"use client"

import { useState, useEffect } from "react"

export default function ConversationList({ onSelectConversation }) {
  const [conversations, setConversations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchConversations()
    const interval = setInterval(fetchConversations, 3000)
    return () => clearInterval(interval)
  }, [])

  const fetchConversations = async () => {
    try {
      const res = await fetch("/api/messages/conversations")
      if (res.ok) {
        const data = await res.json()
        setConversations(data.conversations || [])
      }
    } catch (error) {
      console.error("Error fetching conversations:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="text-center py-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="list-group">
      {conversations.length === 0 ? (
        <div className="alert alert-info m-0">No conversations yet</div>
      ) : (
        conversations.map((conv) => (
          <button
            key={conv.userId}
            type="button"
            className="list-group-item list-group-item-action text-start"
            onClick={() => onSelectConversation(conv.userId, conv.userName)}
          >
            <div className="d-flex justify-content-between align-items-start">
              <div className="flex-grow-1">
                <h6 className="mb-1">{conv.userName}</h6>
                <p className="mb-0 small text-muted text-truncate">{conv.lastMessage}</p>
              </div>
              {conv.unreadCount > 0 && <span className="badge bg-primary rounded-pill ms-2">{conv.unreadCount}</span>}
            </div>
            <small className="text-muted">{new Date(conv.lastMessageTime).toLocaleString()}</small>
          </button>
        ))
      )}
    </div>
  )
}
