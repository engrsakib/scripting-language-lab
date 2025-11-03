"use client"

import { useState, useEffect } from "react"

const badgeColors = {
  bronze: { bg: "bg-warning", text: "text-dark", icon: "🥉" },
  silver: { bg: "bg-secondary", text: "text-white", icon: "🥈" },
  gold: { bg: "bg-success", text: "text-white", icon: "🥇" },
}

export default function BadgeDisplay({ userId }) {
  const [badges, setBadges] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchBadges()
  }, [userId])

  const fetchBadges = async () => {
    try {
      const res = await fetch(`/api/badges?userId=${userId}`)
      if (res.ok) {
        const data = await res.json()
        setBadges(data.badges || [])
      }
    } catch (error) {
      console.error("Error fetching badges:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div className="spinner-border spinner-border-sm" role="status"></div>
  }

  if (badges.length === 0) {
    return <p className="text-muted small">No verified badges yet</p>
  }

  return (
    <div className="d-flex flex-wrap gap-2">
      {badges.map((badge) => {
        const colors = badgeColors[badge.verificationLevel]
        return (
          <div
            key={badge._id}
            className={`badge ${colors.bg} ${colors.text} p-2 d-flex align-items-center gap-2`}
            title={`${badge.skillId.name} - ${badge.verificationLevel.toUpperCase()}`}
          >
            <span>{colors.icon}</span>
            <span>{badge.skillId.name}</span>
            <span className="badge bg-dark ms-1">{badge.averageRating.toFixed(1)}★</span>
          </div>
        )
      })}
    </div>
  )
}
