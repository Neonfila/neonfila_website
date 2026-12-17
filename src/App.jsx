import { useEffect } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import ScrollLink from './components/ScrollLink.jsx'
import Home from './pages/Home.jsx'
import Mapa from './pages/Mapa.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import Gauntlet from './pages/Gauntlet.jsx'
import Footer from './components/Footer.jsx'

// Oju has its own site now; links to the old /#/oju page go there.
function ToOjuSite() {
  useEffect(() => { window.location.replace('https://oju.neonfila.com/') }, [])
  return null
}

// new page → start at the top (the hash router keeps the old scroll otherwise)
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <ScrollLink to="main" className="skip">Skip to content</ScrollLink>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/oju" element={<ToOjuSite />} />
        <Route path="/mapa" element={<Mapa />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        {/* studio tool, unlisted: not in the nav or the apps table */}
        <Route path="/gauntlet" element={<Gauntlet />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  )
}
