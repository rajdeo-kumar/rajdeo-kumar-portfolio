const AUTH_STORAGE_KEY = 'portfolio_admin_auth_session'

export function getAuthSession() {
  const raw = localStorage.getItem(AUTH_STORAGE_KEY)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    localStorage.removeItem(AUTH_STORAGE_KEY)
    return null
  }
}

export function setAuthSession(user) {
  localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({
    user,
    loggedInAt: new Date().toISOString(),
  }))
}

export function clearAuthSession() {
  localStorage.removeItem(AUTH_STORAGE_KEY)
}

export function isAuthenticated() {
  return !!getAuthSession()?.user?.id
}

/**
 * Returns true if the session has exceeded the given timeout.
 * @param {number} timeoutMs - Timeout duration in milliseconds
 */
export function isSessionExpired(timeoutMs) {
  const session = getAuthSession()
  if (!session?.loggedInAt) return true
  const elapsed = Date.now() - new Date(session.loggedInAt).getTime()
  return elapsed >= timeoutMs
}
