"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function ProfileModal({ user, onClose, onRate, onMessage }) {
  const [rating, setRating] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [messageSent, setMessageSent] = useState(false)
  const router = useRouter()

  const handleRate = async () => {
    try {
      const res = await fetch("/api/rating", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user._id, rating }),
      })

      if (res.ok) {
        setSubmitted(true)
        setTimeout(() => {
          onClose()
        }, 1500)
      }
    } catch (error) {
      console.error("Rating error:", error)
    }
  }

  const handleMessage = () => {
    setMessageSent(true)
    setTimeout(() => {
      onClose()
      if (onMessage) {
        onMessage(user._id, user.name)
      } else {
        router.push("/messages")
      }
    }, 800)
  }

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{user.name}</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <p className="text-muted">{user.email}</p>
            {user.bio && <p>{user.bio}</p>}

            <div className="mb-3">
              <h6>Skills Known:</h6>
              <div>
                {user.skillsKnown?.map((skill) => (
                  <span key={skill} className="badge bg-success me-2 mb-2">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-3">
              <h6>Skills Wanted:</h6>
              <div>
                {user.skillsWanted?.map((skill) => (
                  <span key={skill} className="badge bg-warning me-2 mb-2">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-3">
              <p>
                <strong>Rating:</strong> {user.rating?.toFixed(1)} ⭐
              </p>
            </div>

            {!submitted && (
              <div className="mb-3">
                <label className="form-label">Rate this user:</label>
                <div>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      className="btn btn-link p-0 me-2"
                      onClick={() => setRating(star)}
                      style={{
                        fontSize: "24px",
                        color: star <= rating ? "#ffc107" : "#6c757d",
                      }}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>
            )}

            {submitted && <div className="alert alert-success">Rating submitted!</div>}
            {messageSent && <div className="alert alert-info">Opening messages...</div>}
          </div>
          <div className="modal-footer">
            {!submitted && !messageSent && (
              <>
                <button className="btn btn-success" onClick={handleMessage}>
                  Message
                </button>
                <button className="btn btn-primary" onClick={handleRate} disabled={rating === 0}>
                  Submit Rating
                </button>
              </>
            )}
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
