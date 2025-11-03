"use client"

import { useState, useEffect } from "react"

export default function ToastContainer() {
  const [toasts, setToasts] = useState([])

  useEffect(() => {
    const handleToast = (event) => {
      const { message, type = "info", duration = 3000 } = event.detail
      const id = Date.now()

      setToasts((prev) => [...prev, { id, message, type }])

      if (duration > 0) {
        setTimeout(() => {
          removeToast(id)
        }, duration)
      }
    }

    window.addEventListener("showToast", handleToast)
    return () => window.removeEventListener("showToast", handleToast)
  }, [])

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }

  const getToastClass = (type) => {
    const baseClass = "alert alert-dismissible fade show"
    switch (type) {
      case "success":
        return `${baseClass} alert-success`
      case "error":
        return `${baseClass} alert-danger`
      case "warning":
        return `${baseClass} alert-warning`
      case "info":
      default:
        return `${baseClass} alert-info`
    }
  }

  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        zIndex: 9999,
        maxWidth: "400px",
      }}
    >
      {toasts.map((toast) => (
        <div key={toast.id} className={getToastClass(toast.type)} role="alert">
          {toast.message}
          <button type="button" className="btn-close" onClick={() => removeToast(toast.id)} aria-label="Close"></button>
        </div>
      ))}
    </div>
  )
}
