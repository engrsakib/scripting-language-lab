"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import ProfileModal from "@/components/ProfileModal"

export default function Matches() {
  const [matches, setMatches] = useState([])
  const [searchQuery, setSearchQuery] = useState("")
  const [skillFilter, setSkillFilter] = useState("")
  const [loading, setLoading] = useState(true)
  const [selectedUser, setSelectedUser] = useState(null)
  const [connecting, setConnecting] = useState(false)
  const router = useRouter()

  useEffect(() => {
    fetchMatches()
  }, [searchQuery, skillFilter])

  const fetchMatches = async () => {
    try {
      setLoading(true)
      let url = "/api/matches"

      if (searchQuery || skillFilter) {
        url = `/api/users/search?q=${searchQuery}&skill=${skillFilter}`
      }

      const res = await fetch(url)
      if (!res.ok) {
        if (res.status === 401) {
          router.push("/auth/login")
        }
        return
      }
      const data = await res.json()
      setMatches(Array.isArray(data) ? data : data.users || [])
    } catch (error) {
      console.error("Error fetching matches:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleConnect = async (userId) => {
    try {
      setConnecting(true)
      const res = await fetch("/api/connections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ connectedUserId: userId }),
      })

      if (res.ok) {
        alert("Connection request sent!")
        setSelectedUser(null)
      } else {
        const error = await res.json()
        alert(error.error || "Failed to send connection request")
      }
    } catch (error) {
      console.error("Error connecting:", error)
      alert("Failed to send connection request")
    } finally {
      setConnecting(false)
    }
  }

  if (loading && matches.length === 0) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <div className="mb-5">
        <h2 className="mb-4">Find Skill Matches</h2>

        {/* Search Bar */}
        <div className="row g-3 mb-4">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Search by name or bio..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="Filter by skill..."
              value={skillFilter}
              onChange={(e) => setSkillFilter(e.target.value)}
            />
          </div>
        </div>
      </div>

      {matches.length === 0 ? (
        <div className="alert alert-info">
          {searchQuery || skillFilter
            ? "No users found matching your search."
            : "No matches found yet. Add more skills to your profile!"}
        </div>
      ) : (
        <div className="row">
          {matches.map((match) => (
            <div key={match._id} className="col-md-6 col-lg-4 mb-4">
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title">{match.name}</h5>
                  <p className="card-text text-muted">{match.email}</p>

                  {match.bio && <p className="card-text small">{match.bio}</p>}

                  <div className="mb-3">
                    <p className="small mb-2">
                      <strong>Can teach:</strong>
                    </p>
                    <div>
                      {match.skillsKnown?.map((skill) => (
                        <span key={skill} className="badge bg-success me-2 mb-2">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="small mb-2">
                      <strong>Wants to learn:</strong>
                    </p>
                    <div>
                      {match.skillsWanted?.map((skill) => (
                        <span key={skill} className="badge bg-warning me-2 mb-2">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="small">
                    <strong>Rating:</strong> {match.rating?.toFixed(1)} ⭐
                  </p>

                  <button className="btn btn-primary w-100" onClick={() => setSelectedUser(match)}>
                    View Profile
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedUser && (
        <ProfileModal
          user={selectedUser}
          onClose={() => setSelectedUser(null)}
          onConnect={() => handleConnect(selectedUser._id)}
          connecting={connecting}
          onRate={() => {
            setSelectedUser(null)
            fetchMatches()
          }}
        />
      )}
    </div>
  )
}
