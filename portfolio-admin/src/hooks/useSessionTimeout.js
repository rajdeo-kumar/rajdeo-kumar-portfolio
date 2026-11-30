import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { clearAuthSession, getAuthSession } from '../services/auth'
import { configApi } from '../services/api'

const WARNING_BEFORE_MS = 30_000   // show warning 30 s before expiry
const CHECK_INTERVAL_MS = 1_000    // check every 1 s

/**
 * Watches the current session against the timeout configured in the database.
 * Automatically logs out and redirects to /login when the session expires.
 * Shows a toast warning 30 seconds before expiry.
 */
export function useSessionTimeout() {
  const navigate = useNavigate()
  const [timeoutMs, setTimeoutMs] = useState(null)
  const [remainingMs, setRemainingMs] = useState(null)
  const warnedRef = useRef(false)
  const warningToastRef = useRef(null)

  // Fetch timeout from backend once on mount
  useEffect(() => {
    configApi.getSessionTimeout()
      .then(res => setTimeoutMs(res.data.timeoutMilliseconds))
      .catch(() => {
        // Fall back to 2-minute default if backend unreachable
        setTimeoutMs(2 * 60 * 1000)
      })
  }, [])

  useEffect(() => {
    if (timeoutMs == null) return

    const check = () => {
      const session = getAuthSession()
      if (!session?.loggedInAt) {
        setRemainingMs(null)
        return
      }

      const elapsed = Date.now() - new Date(session.loggedInAt).getTime()
      const remaining = timeoutMs - elapsed
      setRemainingMs(Math.max(remaining, 0))

      if (remaining <= 0) {
        // Session expired — clean up and redirect
        if (warningToastRef.current) {
          toast.dismiss(warningToastRef.current)
          warningToastRef.current = null
        }
        clearAuthSession()
        toast.error('Your session has expired. Please login again.', { duration: 5000 })
        navigate('/login', { replace: true })
        return
      }

      if (remaining <= WARNING_BEFORE_MS && !warnedRef.current) {
        warnedRef.current = true
        const secondsLeft = Math.ceil(remaining / 1000)
        warningToastRef.current = toast(
          `⚠️ Session expiring in ${secondsLeft} seconds. Please save your work.`,
          { duration: WARNING_BEFORE_MS, icon: '⚠️', style: { background: '#92400e', color: '#fef3c7', border: '1px solid #f59e0b' } }
        )
      }
    }

    // Run once immediately, then on interval
    check()
    const id = setInterval(check, CHECK_INTERVAL_MS)
    return () => {
      clearInterval(id)
      warnedRef.current = false
    }
  }, [timeoutMs, navigate])

  return { remainingMs, timeoutMs }
}
