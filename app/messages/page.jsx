"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import ChatWindow from "@/components/ChatWindow"
import ConversationList from "@/components/ConversationList"

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(null)
  const [selectedUserName, setSelectedUserName] = useState("")
  const router = useRouter()

  const handleSelectConversation = (userId, userName) => {
    setSelectedConversation(userId)
    setSelectedUserName(userName)
  }

  const handleCloseChat = () => {
    setSelectedConversation(null)
    setSelectedUserName("")
  }

  return (
    <div className="container py-5">
      <div className="row">
        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Conversations</h5>
            </div>
            <div className="card-body p-0">
              <ConversationList onSelectConversation={handleSelectConversation} />
            </div>
          </div>
        </div>

        <div className="col-md-8">
          {selectedConversation ? (
            <ChatWindow userId={selectedConversation} userName={selectedUserName} onClose={handleCloseChat} />
          ) : (
            <div className="card">
              <div className="card-body text-center py-5">
                <p className="text-muted">Select a conversation to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
