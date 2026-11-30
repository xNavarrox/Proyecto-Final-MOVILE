import { useEffect, useRef, useState } from 'react'

export function useApiResource(request, path) {
  const [revision, setRevision] = useState(0)
  const [result, setResult] = useState({ data: null, error: '', path: null, revision: -1 })

  useEffect(() => {
    if (!path) return

    const controller = new AbortController()
    request(path, { signal: controller.signal }).then(
      (data) => {
        if (!controller.signal.aborted) setResult({ data, error: '', path, revision })
      },
      (error) => {
        if (!controller.signal.aborted) setResult({ data: null, error: error.message, path, revision })
      },
    )
    return () => controller.abort()
  }, [request, path, revision])

  const loading = Boolean(path) && (result.path !== path || result.revision !== revision)
  return {
    data: result.path === path ? result.data : null,
    error: loading || result.path !== path ? '' : result.error,
    loading,
    reload: () => setRevision((value) => value + 1),
  }
}

export function useApiAction(request) {
  const inFlight = useRef(null)
  const [state, setState] = useState({ pending: false, error: '', message: '' })

  useEffect(() => () => inFlight.current?.abort(), [])

  async function run(path, options, onSuccess) {
    if (inFlight.current) return

    const controller = new AbortController()
    inFlight.current = controller
    setState({ pending: true, error: '', message: '' })
    try {
      const result = await request(path, { ...options, signal: controller.signal })
      if (controller.signal.aborted) return
      const message = onSuccess(result) || ''
      setState({ pending: false, error: '', message })
    } catch (error) {
      if (!controller.signal.aborted) {
        setState({ pending: false, error: error.message, message: '' })
      }
    } finally {
      inFlight.current = null
    }
  }

  return { ...state, run }
}
