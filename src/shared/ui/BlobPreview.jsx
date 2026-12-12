// Owner: Sarwar. Shows a protected file (needs the login token, so a plain link cannot be used). PDFs and images only.
import { useEffect, useRef, useState } from 'react'
import { friendlyError } from '../errors.js'

export default function BlobPreview({ id, load, alt = 'Uploaded file' }) {
  const [state, setState] = useState({ url: null, type: '', error: '' })
  const loadRef = useRef(load)
  loadRef.current = load
  useEffect(() => {
    let alive = true, url = null
    setState({ url: null, type: '', error: '' })
    loadRef.current()
      .then((blob) => { url = URL.createObjectURL(blob); alive && setState({ url, type: blob.type, error: '' }) })
      .catch((e) => alive && setState({ url: null, type: '', error: friendlyError(e) }))
    return () => { alive = false; if (url) URL.revokeObjectURL(url) }
  }, [id])
  if (state.error) return <p role="alert" className="text-sm text-red-800">{state.error}</p>
  if (!state.url) return <p className="text-sm text-slate-600">Loading the file...</p>
  return state.type === 'application/pdf'
    ? <object data={state.url} type="application/pdf" className="h-96 w-full rounded border" aria-label={alt}><a href={state.url}>Open the PDF</a></object>
    : <img src={state.url} alt={alt} className="max-h-96 w-full rounded border object-contain" />
}
