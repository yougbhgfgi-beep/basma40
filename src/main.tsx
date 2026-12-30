import { Component, type ErrorInfo, type ReactNode, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('App error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(180deg, #071E18 0%, #103329 50%, #4A0D1B 100%)',
            color: '#FFFDF9',
            fontFamily: 'Tajawal, sans-serif',
            padding: '24px',
            textAlign: 'center',
          }}
        >
          <h1 style={{ fontSize: '28px', color: '#F7E3AF', marginBottom: '12px' }}>
            حكايتنا في ليلة الكريسماس
          </h1>
          <p style={{ opacity: 0.85, marginBottom: '20px' }}>حدث خطأ بسيط أثناء التحميل</p>
          <button
            onClick={() => window.location.reload()}
            style={{
              padding: '12px 28px',
              borderRadius: '999px',
              background: 'linear-gradient(180deg, #D42A45, #8B1228)',
              color: '#FFFDF9',
              border: '1px solid #F7E3AF',
              cursor: 'pointer',
            }}
          >
            إعادة المحاولة
          </button>
        </div>
      )
    }
    return this.props.children
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
