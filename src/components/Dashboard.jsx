import { motion } from 'framer-motion';

export default function Dashboard({ xp, rank, progress }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 backdrop-blur-md rounded-2xl p-6 space-y-4"
    >
      <h2 className="text-2xl text-salsa-yellow">Mi Progreso</h2>
      <div className="flex justify-between items-center">
        <span className="text-xl">{rank.name}</span>
        <span className="text-lg">{xp} XP</span>
      </div>
      <div className="w-full bg-gray-300/30 rounded-full h-4 overflow-hidden">
        <motion.div
          className="bg-salsa-orange h-full rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.8 }}
        />
      </div>
      <p className="text-right text-sm">{progress}% hasta el próximo rango</p>
    </motion.div>
  );
}