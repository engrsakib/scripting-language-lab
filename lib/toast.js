export const showToast = (message, type = "info", duration = 3000) => {
  const event = new CustomEvent("showToast", {
    detail: { message, type, duration },
  })
  window.dispatchEvent(event)
}

export const showSuccessToast = (message, duration = 3000) => {
  showToast(message, "success", duration)
}

export const showErrorToast = (message, duration = 3000) => {
  showToast(message, "error", duration)
}

export const showWarningToast = (message, duration = 3000) => {
  showToast(message, "warning", duration)
}

export const showInfoToast = (message, duration = 3000) => {
  showToast(message, "info", duration)
}
