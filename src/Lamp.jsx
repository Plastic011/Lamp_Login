import { motion, useAnimationControls } from 'framer-motion';
import { useEffect, useRef } from 'react';

export default function Lamp({ isOn, onToggle }) {
  const controls = useAnimationControls();
  const mounted = useRef(false);

  // Pendulum swing whenever the light is toggled (matches the reference video:
  // pulling the chain kicks the whole fixture into a damped swing, not just the tab)
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion) return;

    controls.start({
      rotate: [0, 13, -10, 7, -5, 3, -1.5, 0],
      transition: {
        duration: 1.7,
        ease: 'easeInOut',
        times: [0, 0.12, 0.28, 0.45, 0.62, 0.78, 0.9, 1],
      },
    });
  }, [isOn, controls]);

  return (
    <div className="lamp" onClick={onToggle} role="button" aria-pressed={isOn} tabIndex={0}>
      {/* everything above the ceiling anchor swings together */}
      <motion.div className="lamp__rig" animate={controls} style={{ transformOrigin: '50% 0%' }}>
        {/* cone of light thrown downward, swings with the bulb */}
        <motion.div
          className="lamp__cone"
          initial={false}
          animate={{ opacity: isOn ? 1 : 0, scaleY: isOn ? 1 : 0.6 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />

        <svg
          className="lamp__svg"
          width="200"
          height="230"
          viewBox="0 0 200 230"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="bulbOnGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#fff8e1" />
              <stop offset="45%" stopColor="#ffe8a3" />
              <stop offset="100%" stopColor="#ffcf5c" />
            </radialGradient>
            <radialGradient id="bulbOffGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#2c2c30" />
              <stop offset="100%" stopColor="#17171a" />
            </radialGradient>
            <radialGradient id="bulbGlowGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255,214,130,0.55)" />
              <stop offset="100%" stopColor="rgba(255,214,130,0)" />
            </radialGradient>
          </defs>

          {/* cord from the ceiling down to the socket */}
          <line x1="100" y1="0" x2="100" y2="38" stroke="#3a3a3a" strokeWidth="2" />

          {/* socket / cap */}
          <rect x="86" y="34" width="28" height="16" rx="4" fill="#232323" />
          <rect x="90" y="48" width="20" height="8" fill="#18181a" />

          {/* soft halo behind the glass, only when on */}
          <motion.circle
            cx="100"
            cy="100"
            r="62"
            fill="url(#bulbGlowGrad)"
            initial={false}
            animate={{ opacity: isOn ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          />

          {/* bulb glass - crossfade between off/on fills so the color transition is smooth */}
          <circle cx="100" cy="100" r="42" fill="url(#bulbOffGrad)" stroke="#3a3a3e" strokeWidth="1.5" />
          <motion.circle
            cx="100"
            cy="100"
            r="42"
            fill="url(#bulbOnGrad)"
            stroke="#ffdd8a"
            strokeWidth="1.5"
            initial={false}
            animate={{ opacity: isOn ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          />

          {/* filament - visible as a dark squiggle when off, glows warm when on */}
          <motion.path
            d="M84 88 L100 78 L92 100 L108 100 L100 122 L116 88"
            fill="none"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{
              stroke: isOn ? '#fff4cf' : '#4a4a50',
              filter: isOn
                ? 'drop-shadow(0 0 6px rgba(255,220,140,0.9))'
                : 'drop-shadow(0 0 0px rgba(255,220,140,0))',
            }}
            transition={{ duration: 0.5 }}
          />

          {/* pull chain — lengthened */}
            <line
            x1="100"
            y1="56"
            x2="100"
            y2="190"          // was 150 — chain now 40px longer
            stroke={isOn ? '#e8c877' : '#555'}
            strokeWidth="1.5"
            />
        </svg>

        {/* pull tab - tactile press, sits at the end of the chain */}
        <motion.div
          className="lamp__pull"
          style={{
            background: isOn
              ? 'linear-gradient(180deg,#ffe28a,#e8b84b)'
              : 'linear-gradient(180deg,#5a5a5a,#3a3a3a)',
          }}
          whileTap={{ y: 10, scaleY: 1.15 }}
          transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        />
      </motion.div>

      {/* floor / card glow stays put - doesn't swing with the fixture */}
      <motion.div
        className="lamp__floor-glow"
        initial={false}
        animate={{ opacity: isOn ? 0.9 : 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      />
    </div>
  );
}