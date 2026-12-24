import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './resume.css'
import ResumeView from './components/ResumeView'

// resume.mullecker.com shows the finished resume. Every other address, including
// resume-builder.mullecker.com, is the builder. Add ?edit or ?view to force one.
const params = new URLSearchParams(window.location.search)
const viewOnly = params.has('view') || (window.location.hostname === 'resume.mullecker.com' && !params.has('edit'))
const App = lazy(() => import('./App.tsx'))

document.title = viewOnly ? 'William Mullecker | Resume' : 'Resume builder | William Mullecker'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {viewOnly ? <ResumeView /> : <Suspense fallback={null}><App /></Suspense>}
  </StrictMode>,
)
