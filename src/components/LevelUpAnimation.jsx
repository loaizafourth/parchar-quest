import { motion, AnimatePresence } from 'framer-motion';

export default function LevelUpAnimation({ show, previous, current }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-salsa-purple rounded-3xl p-10 text-center shadow-2xl border-4 border-salsa-yellow"
            initial={{ scale: 0.5, rotate: -5 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            <p className="text-2xl text-salsa-yellow">¡Subiste de rango!</p>
            <p className="text-white/80 line-through mt-2">{previous?.name}</p>
            <p className="text-4xl mt-2 text-white">{current.name}</p>
            <div className="flex justify-center gap-2 mt-4 text-4xl">
              <motion.span animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 0.6 }}>⭐</motion.span>
              <motion.span animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: 0.2 }}>🎉</motion.span>
              <motion.span animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}>⭐</motion.span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}