import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import HomePage from './pages/HomePage'
import ProfilePage from './pages/ProfilePage'
import ExperiencePage from './pages/ExperiencePage'
import ClientsPage from './pages/ClientsPage'
import ReelsPage from './pages/ReelsPage'
import VoiceoverPage from './pages/VoiceoverPage'
import DesignsPage from './pages/DesignsPage'

function App() {
  return (
    <Router>
      <div className="min-h-screen">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/clients" element={<ClientsPage />} />
          <Route path="/reels" element={<ReelsPage />} />
          <Route path="/voiceover" element={<VoiceoverPage />} />
          <Route path="/designs" element={<DesignsPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

