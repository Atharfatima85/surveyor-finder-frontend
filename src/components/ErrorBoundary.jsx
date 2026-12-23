import { Component } from 'react'
import Button from './Button'
import Notice from './Notice'

/** Also catches pages that can no longer be loaded after an update of the website. */
export default class ErrorBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div role="alert" className="mx-auto max-w-lg space-y-4 px-4 py-16">
        <Notice tone="danger" title="This page stopped working">Reload it to continue.</Notice>
        <Button onClick={() => window.location.reload()}>Reload the page</Button>
      </div>
    )
  }
}
