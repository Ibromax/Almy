import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AudioProvider } from '@/audio/AudioProvider'
import { CoverFlightProvider } from '@/components/CoverFlight'
import Equalizer from '@/components/Equalizer'
import Footer from '@/components/Footer'
import GlobalAudioPlayer from '@/components/GlobalAudioPlayer'
import Navigation from '@/components/Navigation'
import { ToastProvider } from '@/components/Toast'
import { routerBasename } from '@/lib/assets'
import { useScrollManager } from '@/lib/scroll'
import HomePage from '@/pages/HomePage'
import MusicDetailPage from '@/pages/MusicDetailPage'
import NotFoundPage from '@/pages/NotFoundPage'

const INTRO_KEY = 'almy:intro-seen'

/** First-visit curtain: the wordmark and a beat, then the page rises into view. */
function IntroCurtain() {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(() => typeof window !== 'undefined' && !window.sessionStorage.getItem(INTRO_KEY))
  useEffect(() => {
    if (!show) return
    window.sessionStorage.setItem(INTRO_KEY, '1')
    const t = window.setTimeout(() => setShow(false), reduce ? 300 : 1150)
    return () => window.clearTimeout(t)
  }, [show, reduce])
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          data-playing="true"
          aria-hidden
          className="fixed inset-0 z-90 flex flex-col items-center justify-center gap-18px bg-ink"
          exit={reduce ? { opacity: 0 } : { y: '-100%', borderBottomLeftRadius: '50% 120px', borderBottomRightRadius: '50% 120px' }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.span
            className="font-script text-[64px] leading-18 tracking-[-1.4px] text-sun"
            initial={{ opacity: 0, y: 20, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -2 }}
            transition={{ type: 'spring', stiffness: 160, damping: 14 }}
          >
            Almy
          </motion.span>
          <Equalizer color="#ef5a32" />
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function Shell() {
  const location = useLocation()
  const reduce = useReducedMotion()
  useScrollManager()

  return (
    <>
      <a href="#main" className="font-p500 fixed left-3 top-3 z-100 translate-y-[-200%] rounded-[30px] bg-ink px-4.5 py-2.5 text-[14px] text-cream focus:translate-y-0">
        Skip to content
      </a>
      <Navigation />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12, transition: { duration: 0.3, ease: [0.65, 0, 0.35, 1] } }}
        >
          <main id="main" tabIndex={-1} className="outline-none">
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/music/:id" element={<MusicDetailPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </motion.div>
      </AnimatePresence>
      <GlobalAudioPlayer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter basename={routerBasename}>
      <AudioProvider>
        <ToastProvider>
          <CoverFlightProvider>
            <IntroCurtain />
            <Shell />
          </CoverFlightProvider>
        </ToastProvider>
      </AudioProvider>
    </BrowserRouter>
  )
}
