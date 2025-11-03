"use client"

import { useState } from "react"

export default function VerifiedBadgeModal({ userId, skillId, onClose, onSuccess }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleAwardBadge = async () => {
    try {
      setLoading(true)
      setError("")

      const res = await fetch("/api/badges/award", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, skillId }),
      })

      if (res.ok) {
        const data = await res.json()
        onSuccess(data.badge)
        onClose()
      } else {
        const errorData = await res.json()
        setError(errorData.error || "Failed to award badge")
      }
    } catch (err) {
      setError("An error occurred")
      console.error("Error:", err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="modal d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">Award Verified Badge</h5>
            <button type="button" className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body">
            {error && <div className="alert alert-danger">{error}</div>}

            <p>
              This user has demonstrated excellence in this skill. Award them a verified badge to recognize their
              expertise?
            </p>

            <div className="alert alert-info">
              <strong>Badge Levels:</strong>
              <ul className="mb-0 mt-2">
                <li>🥉 Bronze: 1+ reviews, 3.0+ rating</li>
                <li>🥈 Silver: 5+ reviews, 4.0+ rating</li>
                <li>🥇 Gold: 10+ reviews, 4.5+ rating</li>
              </ul>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="button" className="btn btn-primary" onClick={handleAwardBadge} disabled={loading}>
              {loading ? "Awarding..." : "Award Badge"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
