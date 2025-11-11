import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { ErrorBoundary } from './components/ErrorBoundary.tsx'
import { logPerformanceMetrics } from './utils/performance.ts'
import './index.css'

// Log performance metrics in development
if (import.meta.env.DEV) {
  logPerformanceMetrics();
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>,
)
