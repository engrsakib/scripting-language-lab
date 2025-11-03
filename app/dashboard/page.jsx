"use client"

import React, { useCallback, useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import SkillCard from "@/components/SkillCard"

/*
  Dashboard.jsx — polished UI-focused JSX version
  - Cleaner, more modern layout with card header, subtle borders and spacing
  - Skill chips, accessible controls, keyboard support
  - Small UX improvements: inline add buttons, disabled-save visual, confirmations
  - Keeps same fetch/save behavior but improves clarity and visuals
  - Replace/adjust CSS classes if you're not using Bootstrap (class names use Bootstrap v5)
*/

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [newSkillKnown, setNewSkillKnown] = useState("")
  const [newSkillWanted, setNewSkillWanted] = useState("")
  const [bio, setBio] = useState("")
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState(null) // simple inline feedback
  const router = useRouter()

  useEffect(() => {
    fetchUser()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const fetchUser = useCallback(async () => {
    try {
      setLoading(true)
      const res = await fetch("/api/user/profile")
      if (!res.ok) {
        router.push("/auth/login")
        return
      }
      const data = await res.json()
      setUser({
        _id: data._id,
        name: data.name,
        email: data.email,
        bio: data.bio || "",
        skillsKnown: data.skillsKnown || [],
        skillsWanted: data.skillsWanted || [],
      })
      setBio(data.bio || "")
    } catch (err) {
      console.error("Error fetching user:", err)
      router.push("/auth/login")
    } finally {
      setLoading(false)
    }
  }, [router])

  const showMessage = (text, type = "success") => {
    setMessage({ text, type })
    setTimeout(() => setMessage(null), 3000)
  }

  const addSkillKnown = useCallback(() => {
    if (!newSkillKnown.trim() || !user) return
    const normalized = newSkillKnown.trim()
    const exists = (user.skillsKnown || []).some(
      (s) => s.toLowerCase() === normalized.toLowerCase()
    )
    if (exists) {
      setNewSkillKnown("")
      showMessage("Skill already added", "warning")
      return
    }
    setUser((prev) => ({
      ...prev,
      skillsKnown: [...(prev.skillsKnown || []), normalized],
    }))
    setNewSkillKnown("")
  }, [newSkillKnown, user])

  const addSkillWanted = useCallback(() => {
    if (!newSkillWanted.trim() || !user) return
    const normalized = newSkillWanted.trim()
    const exists = (user.skillsWanted || []).some(
      (s) => s.toLowerCase() === normalized.toLowerCase()
    )
    if (exists) {
      setNewSkillWanted("")
      showMessage("Skill already added", "warning")
      return
    }
    setUser((prev) => ({
      ...prev,
      skillsWanted: [...(prev.skillsWanted || []), normalized],
    }))
    setNewSkillWanted("")
  }, [newSkillWanted, user])

  const removeSkillKnown = useCallback((skill) => {
    setUser((prev) => ({
      ...prev,
      skillsKnown: (prev.skillsKnown || []).filter((s) => s !== skill),
    }))
  }, [])

  const removeSkillWanted = useCallback((skill) => {
    setUser((prev) => ({
      ...prev,
      skillsWanted: (prev.skillsWanted || []).filter((s) => s !== skill),
    }))
  }, [])

  const handleSave = useCallback(async () => {
    if (!user) return
    setSaving(true)
    try {
      const res = await fetch("/api/user/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bio,
          skillsKnown: user.skillsKnown || [],
          skillsWanted: user.skillsWanted || [],
        }),
      })

      if (res.ok) {
        const data = await res.json()
        setUser((prev) => ({
          ...prev,
          bio: data.bio ?? bio,
          skillsKnown: data.skillsKnown ?? (prev && prev.skillsKnown) ?? [],
          skillsWanted: data.skillsWanted ?? (prev && prev.skillsWanted) ?? [],
        }))
        showMessage("Profile updated successfully", "success")
      } else {
        const errText = await res.text()
        console.error("Save failed:", res.status, errText)
        showMessage("Failed to save profile", "danger")
      }
    } catch (err) {
      console.error("Error saving profile:", err)
      showMessage("Error saving profile", "danger")
    } finally {
      setSaving(false)
    }
  }, [user, bio])

  const onKeyAddKnown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addSkillKnown()
    }
  }

  const onKeyAddWanted = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addSkillWanted()
    }
  }

  const knownCount = useMemo(() => (user?.skillsKnown?.length ?? 0), [user])
  const wantedCount = useMemo(() => (user?.skillsWanted?.length ?? 0), [user])

  if (loading) {
    return (
      <div className="container py-5 text-center" role="status" aria-live="polite">
        <div className="spinner-border" role="status" aria-hidden="true" />
        <div className="mt-2">Loading your profile…</div>
      </div>
    )
  }

  if (!user) return null

  return (
    <main className="container py-5">
      <div className="row justify-content-center">
        <section className="col-lg-8">
          <div className="card shadow-sm">
            <div className="card-header d-flex align-items-center justify-content-between bg-white">
              <div>
                <h2 className="h5 mb-0">My Profile</h2>
                <small className="text-muted">Update your bio and skills</small>
              </div>

              <div className="d-flex gap-2">
                <button
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => {
                    setBio(user.bio || "")
                    void fetchUser()
                    showMessage("Profile refreshed", "info")
                  }}
                >
                  Refresh
                </button>

                <button
                  className={`btn btn-sm ${saving ? "btn-secondary" : "btn-primary"}`}
                  onClick={handleSave}
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save"}
                </button>
              </div>
            </div>

            <div className="card-body">
              {/* Inline message */}
              {message && (
                <div
                  className={`alert alert-${message.type} py-2`}
                  role="status"
                  aria-live="polite"
                >
                  {message.text}
                </div>
              )}

              <div className="mb-3 row">
                <div className="col-md-6">
                  <label className="form-label small">Name</label>
                  <input className="form-control" value={user.name} disabled />
                </div>
                <div className="col-md-6">
                  <label className="form-label small">Email</label>
                  <input className="form-control" value={user.email} disabled />
                </div>
              </div>

              <div className="mb-4">
                <label htmlFor="bio" className="form-label">Bio</label>
                <textarea
                  id="bio"
                  className="form-control"
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="A short summary about you — what you teach or want to learn."
                  rows={4}
                />
                <div className="form-text">{bio.length}/300</div>
              </div>

              <div className="row gx-4 gy-3">
                {/* Teach column */}
                <div className="col-md-6">
                  <div className="mb-2 d-flex justify-content-between align-items-center">
                    <h5 className="h6 mb-0">Skills I Can Teach</h5>
                    <small className="text-muted">{knownCount}</small>
                  </div>

                  <div className="input-group mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Add a skill (Enter to add)"
                      value={newSkillKnown}
                      onChange={(e) => setNewSkillKnown(e.target.value)}
                      onKeyDown={onKeyAddKnown}
                      aria-label="Add a skill you can teach"
                    />
                    <button className="btn btn-outline-primary" onClick={addSkillKnown}>
                      Add
                    </button>
                  </div>

                  <div className="d-flex flex-wrap gap-2">
                    {user.skillsKnown && user.skillsKnown.length > 0 ? (
                      user.skillsKnown.map((skill) => (
                        <SkillCard key={skill} skill={skill} onRemove={removeSkillKnown} />
                      ))
                    ) : (
                      <div className="text-muted">No skills added yet.</div>
                    )}
                  </div>
                </div>

                {/* Learn column */}
                <div className="col-md-6">
                  <div className="mb-2 d-flex justify-content-between align-items-center">
                    <h5 className="h6 mb-0">Skills I Want to Learn</h5>
                    <small className="text-muted">{wantedCount}</small>
                  </div>

                  <div className="input-group mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Add a skill (Enter to add)"
                      value={newSkillWanted}
                      onChange={(e) => setNewSkillWanted(e.target.value)}
                      onKeyDown={onKeyAddWanted}
                      aria-label="Add a skill you want to learn"
                    />
                    <button className="btn btn-outline-primary" onClick={addSkillWanted}>
                      Add
                    </button>
                  </div>

                  <div className="d-flex flex-wrap gap-2">
                    {user.skillsWanted && user.skillsWanted.length > 0 ? (
                      user.skillsWanted.map((skill) => (
                        <SkillCard key={skill} skill={skill} onRemove={removeSkillWanted} />
                      ))
                    ) : (
                      <div className="text-muted">No skills added yet.</div>
                    )}
                  </div>
                </div>
              </div>

              <div className="d-flex justify-content-end gap-2 mt-4">
                <button
                  className="btn btn-outline-danger"
                  onClick={() => {
                    setBio(user.bio || "")
                    void fetchUser()
                    showMessage("Changes discarded", "info")
                  }}
                >
                  Reset
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handleSave}
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Profile"}
                </button>
              </div>
            </div>
          </div>

          {/* Small help footer */}
          <div className="text-center text-muted small mt-3">
            Tip: Press Enter in the input to quickly add skills. Click a skill's remove button to delete it.
          </div>
        </section>
      </div>
    </main>
  )
}