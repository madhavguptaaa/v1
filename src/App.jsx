import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Heart } from 'lucide-react'
import Background from './components/Background'
import './App.css'

const NO_MESSAGES = [
  "Are you sure? 🥺",
  "Aise karegi? 💔",
  "bahut marunga Disha Mahana!",
  "Kyaaaa haiiiii !!!! 😭",
  "Excuse me? COME AGAIN!❤️",
  "bas kardo baby!🥺",
  "I'm mad at you now! ",
  "jaldi YES kar abbbbb!!!"
];

export default function App() {
  const [yesPressed, setYesPressed] = useState(false)
  const [noBtnState, setNoBtnState] = useState({
    x: 0,
    y: 0
  })

  // Track if it has started moving
  const [isRunning, setIsRunning] = useState(false)

  // Toast state
  const [toast, setToast] = useState({ show: false, message: '' })

  const moveNoButton = () => {
    // Always show a message when No button is interacted with
    const randomMsg = NO_MESSAGES[Math.floor(Math.random() * NO_MESSAGES.length)];
    setToast({ show: true, message: randomMsg });

    setTimeout(() => {
      setToast(prev => prev.message === randomMsg ? { ...prev, show: false } : prev);
    }, 2500);

    // Adjust button size based on viewport
    const isMobile = window.innerWidth < 768;
    const btnWidth = isMobile ? 120 : 150;
    const btnHeight = isMobile ? 50 : 80;

    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Calculate maximum allowed coordinates with better bounds for mobile
    const padding = isMobile ? 15 : 20;
    const maxX = viewportWidth - btnWidth - padding;
    const maxY = viewportHeight - btnHeight - padding;

    // Generate random position
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    // Apply clamping with tighter bounds
    const clampedX = Math.max(padding, Math.min(randomX, maxX));
    const clampedY = Math.max(padding + 100, Math.min(randomY, maxY)); // +100 to avoid top navbar

    setNoBtnState({ x: clampedX, y: clampedY })
    setIsRunning(true)
  }

  const handleNoClick = () => {
    moveNoButton();
  }

  const handleYesClick = () => {
    setYesPressed(true)

    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function () {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);

      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#e11d48', '#fda4af', '#fff']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#e11d48', '#fda4af', '#fff']
      });
    }, 250);
  }

  if (yesPressed) {
    return (
      <div className="container celebration">
        <Background />
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="heart-container"
        >
          <Heart size={120} fill="#e11d48" color="#e11d48" />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          Yay! I knew you'd say yes Dee! ❤️
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="subtitle"
        >
          Happy Valentine's Week!
        </motion.p>
      </div>
    )
  }

  return (
    <div className="container">
      <Background />

      {/* Navbar Header */}
      <div className="navbar">
        <h1 className="navbar-title">Hiee Dee!!</h1>
      </div>

      <AnimatePresence>
        {toast.show && (
          <motion.div
            className="toast"
            initial={{ opacity: 0, y: -50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -20, x: "-50%" }}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.8,
          ease: [0.34, 1.56, 0.64, 1],
          delay: 0.1
        }}
        className="card"
      >
        <div className="icon">
          <Heart size={64} fill="#e11d48" color="#e11d48" fillOpacity={0.1} />
        </div>
        <h1>Will you be my (B)alentines Dee?</h1>
        <div className="buttons">
          <button className="btn yes-btn" onClick={handleYesClick}>
            Yes
          </button>

          {/* Internal button - visible only when NOT running */}
          {!isRunning && (
            <button
              className="btn no-btn"
              onMouseEnter={moveNoButton}
              onTouchStart={moveNoButton}
              onClick={handleNoClick}
            >
              No
            </button>
          )}

          {/* Placeholder to keep layout stable */}
          {isRunning && (
            <button className="btn no-btn" style={{ visibility: 'hidden', pointerEvents: 'none' }}>
              No
            </button>
          )}
        </div>
      </motion.div>

      {/* Floating button - lives outside the card context */}
      {isRunning && (
        <motion.button
          className="btn no-btn"
          initial={{ x: noBtnState.x, y: noBtnState.y }}
          animate={{ x: noBtnState.x, y: noBtnState.y }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          style={{
            position: 'fixed',
            left: 0,
            top: 0,
            zIndex: 9999,
          }}
          onMouseEnter={moveNoButton}
          onTouchStart={moveNoButton}
          onClick={handleNoClick}
        >
          No
        </motion.button>
      )}
    </div>
  )
}
