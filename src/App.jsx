import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Lamp from './Lamp';
import LoginCard from './LoginCard';
import './App.css';

export default function App() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="app">
      <motion.p
        className="app__hint"
        animate={{ opacity: isOn ? 0.25 : 0.55 }}
        transition={{ duration: 0.5 }}
      >
        Pull the string to toggle login
      </motion.p>

      <div className="app__stage">
        <Lamp isOn={isOn} onToggle={() => setIsOn((v) => !v)} />

        <AnimatePresence mode="wait">
          {isOn && <LoginCard key="login-card" />}
        </AnimatePresence>
      </div>
    </div>
  );
}
