// Owner: Sarwar (S13). If a screen crashes the user sees a calm message instead of a blank page.
import { Component } from 'react'

export class ErrorBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch(error, info) { console.error('RIDEVAI screen error:', error, info?.componentStack) }   // visible in the browser console and in monitoring tools
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="mx-auto mt-16 max-w-md rounded-lg border border-red-300 bg-red-50 p-6 text-center">
        <h1 className="mb-2 text-xl font-bold text-red-900">Something went wrong</h1>
        <p className="mb-4 text-sm text-red-900">This page could not be shown. Your data is safe. Please reload the page. If it keeps happening, tell the administrator what you were doing.</p>
        <button type="button" className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white" onClick={() => window.location.assign('/')}>Go to the start page</button>
      </div>
    )
  }
}
