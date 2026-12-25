import { useEffect, useState } from 'react'

// load должен быть обёрнут в useCallback
export function useRequest(load) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    load(controller.signal)
      .then((data) => setResult({ load, attempt, status: 'success', data }))
      .catch((error) => {
        if (error.name !== 'AbortError') setResult({ load, attempt, status: 'error', error })
      })
    return () => controller.abort()
  }, [load, attempt])

  const fresh = result?.load === load && result.attempt === attempt
  const status = fresh ? result.status : result ? 'loading' : 'idle'
  return { status, data: result?.data, error: result?.error, retry: () => setAttempt((n) => n + 1) }
}
