"use client"

import { useState, useEffect, useCallback } from "react"
import ProfileModal from "@/components/ProfileModal"

/**
 * Matches.jsx (Tailwind)
 * - Reworked UI to use Tailwind utility classes for a modern, card-based layout
 * - Search now has a prominent input + button; clicking the button (or pressing Enter) runs the search
 * - Added small debounce on input typing to avoid excessive requests but still allow manual search via button
 * - Improved empty / loading states, and a sticky footer CTA section
 *
 * Notes:
 * - Keeps existing API endpoints (/api/matches and /api/users/search)
 * - Keeps ProfileModal usage (unchanged API for callbacks)
 */

export default function Matches() {
  const [matches, setMatches] = useState([])
  const [searchQuery, setSearchQuery] = useState("")
  const [skillFilter, setSkillFilter] = useState("")
  const [loading, setLoading] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)
  const [connecting, setConnecting] = useState(false)
  const [debouncedQuery, setDebouncedQuery] = useState("")
  const [pageInfo, setPageInfo] = useState({ page: 1, total: 0 }) // optional for future pagination

  // Debounce typing (300ms). User can still click Search to force immediate fetch.
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(searchQuery), 300)
    return () => clearTimeout(t)
  }, [searchQuery])

  useEffect(() => {
    // fetch on debounced input change or skill change
    fetchMatches()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedQuery, skillFilter])

  const fetchMatches = useCallback(async (opts = {}) => {
    try {
      setLoading(true)
      const q = opts.q ?? debouncedQuery
      const skill = opts.skill ?? skillFilter
      let url = "/api/matches"
      if (q || skill) {
        // encode query/skill to be safe
        url = `/api/users/search?q=${encodeURIComponent(q || "")}&skill=${encodeURIComponent(skill || "")}`
      }
      const res = await fetch(url)
      if (!res.ok) {
        if (res.status === 401) {
          window.location.href = "/auth/login"
        }
        setMatches([])
        return
      }
      const data = await res.json()
      const users = Array.isArray(data) ? data : data.users || []
      setMatches(users)
      // optional pagination meta if returned
      if (data.total != null) setPageInfo((p) => ({ ...p, total: data.total }))
    } catch (error) {
      console.error("Error fetching matches:", error)
      setMatches([])
    } finally {
      setLoading(false)
    }
  }, [debouncedQuery, skillFilter])

  const handleConnect = async (userId) => {
    try {
      setConnecting(true)
      const res = await fetch("/api/connections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ connectedUserId: userId }),
      })

      if (res.ok) {
        // nicer feedback than alert
        notify("Connection request sent!")
        setSelectedUser(null)
      } else {
        const error = await res.json().catch(() => ({}))
        notify(error.error || "Failed to send connection request", "error")
      }
    } catch (error) {
      console.error("Error connecting:", error)
      notify("Failed to send connection request", "error")
    } finally {
      setConnecting(false)
    }
  }

  // small helper to show temporary messages (simple toast)
  const notify = (message, type = "success") => {
    const el = document.createElement("div")
    el.className =
      "fixed bottom-24 right-6 z-50 max-w-xs px-4 py-2 rounded shadow-lg text-sm " +
      (type === "error" ? "bg-red-600 text-white" : "bg-amber-400 text-slate-900")
    el.textContent = message
    document.body.appendChild(el)
    setTimeout(() => {
      el.animate([{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(12px)" }], { duration: 600 })
      setTimeout(() => el.remove(), 650)
    }, 1400)
  }

  const onSearchSubmit = (e) => {
    if (e) e.preventDefault()
    // force fetch with latest values
    fetchMatches({ q: searchQuery, skill: skillFilter })
  }

  const onKeyPressSearch = (e) => {
    if (e.key === "Enter") {
      onSearchSubmit(e)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">Find Skill Matches</h1>
          <p className="mt-2 text-sm text-slate-600">Search people who can teach what you want or want what you can teach.</p>
        </div>

        {/* Search Panel */}
        <form onSubmit={onSearchSubmit} className="bg-white p-4 rounded-lg shadow-sm border border-slate-100 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
            <div className="md:col-span-1">
              <label className="text-xs text-slate-500 block mb-1">Search</label>
              <input
                type="text"
                className="w-full rounded-md border border-slate-200 px-3 py-2 focus:ring-2 focus:ring-amber-300"
                placeholder="Name, bio, location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={onKeyPressSearch}
              />
            </div>

            <div>
              <label className="text-xs text-slate-500 block mb-1">Filter by skill</label>
              <input
                type="text"
                className="w-full rounded-md border border-slate-200 px-3 py-2 focus:ring-2 focus:ring-amber-300"
                placeholder="e.g., React, Photography"
                value={skillFilter}
                onChange={(e) => setSkillFilter(e.target.value)}
                onKeyDown={onKeyPressSearch}
              />
            </div>

            <div className="flex gap-3 items-end">
              <button
                type="submit"
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-2 rounded-md bg-amber-400 text-slate-900 font-semibold shadow hover:bg-amber-300 transition"
              >
                🔎 Search
              </button>

              <button
                type="button"
                onClick={() => {
                  setSearchQuery("")
                  setSkillFilter("")
                  fetchMatches({ q: "", skill: "" })
                }}
                className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
              >
                Reset
              </button>
            </div>
          </div>
        </form>

        {/* Results / Loading */}
        {loading ? (
          <div className="py-20 flex items-center justify-center">
            <div className="animate-spin w-12 h-12 border-4 border-amber-300 border-t-transparent rounded-full" role="status" />
          </div>
        ) : matches.length === 0 ? (
          <div className="bg-white p-8 rounded-lg border border-slate-100 text-center">
            <p className="text-slate-700 mb-2">
              {searchQuery || skillFilter
                ? "No users found matching your search."
                : "No matches found yet. Add more skills to your profile!"}
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  // clear filters
                  setSearchQuery("")
                  setSkillFilter("")
                  fetchMatches({ q: "", skill: "" })
                }}
                className="px-4 py-2 bg-amber-400 text-slate-900 rounded-md font-semibold"
              >
                Browse all users
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {matches.map((m) => (
              <article key={m._id} className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex flex-col">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-2xl text-amber-400 font-bold">
                    {m.name ? m.name.charAt(0).toUpperCase() : "U"}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-900">{m.name}</h3>
                    <p className="text-sm text-slate-500">{m.email}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-amber-500 font-semibold">{m.rating ? `${m.rating.toFixed(1)} ★` : "—"}</div>
                    <div className="text-xs text-slate-400 mt-1">{m.location || ""}</div>
                  </div>
                </div>

                {m.bio && <p className="mt-3 text-sm text-slate-600 line-clamp-3">{m.bio}</p>}

                <div className="mt-4">
                  <div className="text-xs text-slate-500 mb-2 font-medium">Can teach</div>
                  <div className="flex flex-wrap gap-2">
                    {m.skillsKnown?.length ? (
                      m.skillsKnown.map((s) => (
                        <span key={s} className="text-xs px-2 py-1 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100">
                          {s}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400">—</span>
                    )}
                  </div>
                </div>

                <div className="mt-3">
                  <div className="text-xs text-slate-500 mb-2 font-medium">Wants to learn</div>
                  <div className="flex flex-wrap gap-2">
                    {m.skillsWanted?.length ? (
                      m.skillsWanted.map((s) => (
                        <span key={s} className="text-xs px-2 py-1 bg-amber-50 text-amber-800 rounded-full border border-amber-100">
                          {s}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400">—</span>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex gap-3">
                  <button
                    className="flex-1 px-3 py-2 rounded-md bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
                    onClick={() => setSelectedUser(m)}
                  >
                    View Profile
                  </button>

                  <button
                    className="px-3 py-2 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
                    onClick={() => handleConnect(m._id)}
                    disabled={connecting}
                  >
                    {connecting ? "Sending..." : "Connect"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* simple pagination / info (if you have total) */}
        {pageInfo.total > 0 && (
          <div className="mt-6 text-sm text-slate-500">
            Showing {matches.length} of {pageInfo.total} results
          </div>
        )}
      </div>

      {/* Sticky Footer / CTA area */}
      <footer className="fixed left-0 right-0 bottom-0 bg-white/95 backdrop-blur-md border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-semibold text-slate-900">Can't find the right match?</div>
            <div className="text-xs text-slate-500">Post an event or update your skills to surface better matches.</div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/events/add"
              className="px-4 py-2 rounded-md bg-amber-400 text-slate-900 font-semibold shadow hover:bg-amber-300 transition"
            >
              Add Event
            </a>
            <a
              href="/profile/edit"
              className="px-4 py-2 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
            >
              Edit Profile
            </a>
          </div>
        </div>
      </footer>

      {/* Profile modal */}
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