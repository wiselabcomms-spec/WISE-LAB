import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Clock, Sparkles, ArrowRight } from 'lucide-react'
import { usePrefersReducedMotion } from '@/lib/useTrackState'

/**
 * Persistent "Apply Now" launcher, fixed bottom-left on public pages.
 * When clicked, notifies visitors that applications for the current cohort
 * are currently closed and guides them to stay updated for the next cycle.
 */
// Set to false to hide the floating launcher when applications are closed.
const SHOW_APPLY_NOW_BUTTON = true

export function ApplyNowButton() {
  const reduce = usePrefersReducedMotion()
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  // Close dialog on Escape key press
  useEffect(() => {
    if (!SHOW_APPLY_NOW_BUTTON) return
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  // Listen for custom event from other components (like PMBanner)
  useEffect(() => {
    if (!SHOW_APPLY_NOW_BUTTON) return
    const handleOpenModal = () => setIsOpen(true)
    window.addEventListener('open-apply-modal', handleOpenModal)
    return () => window.removeEventListener('open-apply-modal', handleOpenModal)
  }, [])

  // Applications are currently closed — hide the launcher.
  if (!SHOW_APPLY_NOW_BUTTON) return null

  // Navigate or smooth scroll to the connect section
  const handleStayUpdated = () => {
    setIsOpen(false)
    if (location.pathname === '/') {
      const el = document.getElementById('wise-connect')
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    navigate('/#wise-connect')
  }

  return (
    <>
      {/* Wrapper to hold the button and the pulse effect */}
      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.5, type: 'spring', damping: 20, stiffness: 200 }}
        className="fixed bottom-6 left-6 z-[90] flex items-center justify-center"
      >
        {/* Expanding pulsing ring */}
        <div className="absolute inset-0 rounded-full bg-[#6C1D7A] animate-ping opacity-20" style={{ animationDuration: '3s' }} />
        <div className="absolute inset-[-4px] rounded-full border border-[#6C1D7A]/30 animate-pulse" />

        {/* Actual Button */}
        <a
          href="https://redmarker.io/apply"
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex h-12 items-center gap-2 rounded-full bg-[#6C1D7A] px-5 text-white shadow-lg shadow-[#6C1D7A]/30 transition-all hover:-translate-y-1 hover:bg-[#6C1D7A]/90 hover:shadow-xl hover:shadow-[#6C1D7A]/40"
          aria-label="Apply Now"
        >
          <span className="text-sm font-semibold tracking-wide">Apply Now</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
              aria-hidden="true"
            />

            {/* Modal Card */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="closed-modal-title"
              aria-describedby="closed-modal-desc"
              initial={reduce ? false : { scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 12 }}
              transition={{ type: 'spring', stiffness: 350, damping: 28 }}
              className="relative z-10 w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl border border-plum/10 text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Accent Gradient Bar */}
              <div
                className="h-1.5 w-full"
                style={{ background: 'linear-gradient(90deg, #FF8A65, #2E7D7B, #3D1152)' }}
              />

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close"
                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-plum/5 text-plum/70 hover:bg-plum/10 hover:text-plum transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="p-6 sm:p-7">
                {/* Header with Icon & Status Pill */}
                <div className="flex items-center gap-3.5 mb-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500/15 text-amber-700">
                    <Clock className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-rose-700 border border-rose-200/70">
                      <span className="h-1.5 w-1.5 rounded-full bg-rose-600 animate-pulse" />
                      Applications Closed
                    </span>
                    <h3
                      id="closed-modal-title"
                      className="text-xl font-bold tracking-tight text-gray-950 mt-1 font-display"
                    >
                      Applications are Closed
                    </h3>
                  </div>
                </div>

                {/* Primary Message */}
                <p
                  id="closed-modal-desc"
                  className="text-sm leading-relaxed text-gray-600 mb-5"
                >
                  Applications for WISE Lab Cohort 1 are currently closed. Thank you for your interest! Stay connected with us to be the first to know when admissions open for upcoming cohorts and initiatives.
                </p>

                {/* Info Callout Box */}
                <div className="rounded-2xl bg-[#F4F9F9] border border-[#2E7D7B]/20 p-4 mb-6">
                  <div className="flex items-start gap-2.5">
                    <Sparkles className="h-4 w-4 shrink-0 text-[#2E7D7B] mt-0.5" />
                    <p className="text-xs leading-relaxed text-[#134443]">
                      Missed this cycle? Don’t worry! Get in touch with us to receive an early notification the moment the next cohort opens.
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col-reverse sm:flex-row items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="w-full sm:w-auto flex-1 rounded-xl border border-gray-200 bg-white py-2.5 px-4 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer text-center"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={handleStayUpdated}
                    className="w-full sm:w-auto flex-[1.4] inline-flex items-center justify-center gap-2 rounded-xl bg-[#2E7D7B] py-2.5 px-4 text-sm font-semibold text-white shadow-sm hover:bg-[#256866] transition-all cursor-pointer"
                  >
                    <span>Stay Updated</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
