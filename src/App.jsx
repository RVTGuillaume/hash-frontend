import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ThemeProvider }   from './context/ThemeContext'
import { AuthProvider }    from './context/AuthContext'
import { ToastProvider }   from './context/ToastContext'
import { Navbar }          from './components/Navbar'
import { BottomNav }       from './components/BottomNav'
import { ProtectedRoute }  from './components/ProtectedRoute'
import Home       from './pages/Home'
import Login      from './pages/Login'
import Upload     from './pages/Upload'
import Verify     from './pages/Verify'
import Dashboard  from './pages/Dashboard'
import FileDetail from './pages/FileDetail'

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AuthProvider>
          <ToastProvider>
            <div className="flex flex-col min-h-[100dvh]">
              <Navbar />
              <div
                className="flex-1"
                style={{ paddingBottom: 'calc(72px + env(safe-area-inset-bottom))' }}
              >
                <Routes>
                  <Route path="/"          element={<Home />} />
                  <Route path="/login"     element={<Login />} />
                  <Route path="/upload"    element={<Upload />} />
                  <Route path="/verify"    element={<Verify />} />
                  <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
                  <Route path="/files/:id" element={<ProtectedRoute><FileDetail /></ProtectedRoute>} />
                  <Route path="*"          element={<Navigate to="/" replace />} />
                </Routes>
              </div>
              <footer className="hidden md:block border-t border-[var(--border)] py-3 text-center"
                style={{background:'var(--bg-2)'}}>
                <p className="t-xs text-[var(--txt-3)] t-mono">
                  HashGuard · SHA-512 + SHA3-512 · Cloudinary & MongoDB Atlas
                </p>
              </footer>
              <BottomNav />
            </div>
          </ToastProvider>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  )
}