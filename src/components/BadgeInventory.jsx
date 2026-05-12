const BADGE_INFO = {
  'Salsa-Quest': { emoji: '💃', label: 'Bailarín de Madrugada' },
  'Gastro-Quest': { emoji: '🍲', label: 'Maestro del Sazón' },
  'Audio-Quest': { emoji: '🎤', label: 'Cantante del Barranquero' },
};

export default function BadgeInventory({ badges }) {
  if (!badges.length) return null;
  return (
    <section>
      <h2 className="text-2xl text-salsa-yellow mb-3">Insignias Desbloqueadas</h2>
      <div className="grid grid-cols-3 gap-4">
        {badges.map(type => {
          const info = BADGE_INFO[type] || { emoji: '🏅', label: type };
          return (
            <div key={type} className="bg-white/10 backdrop-blur-md rounded-xl p-4 flex flex-col items-center">
              <span className="text-4xl">{info.emoji}</span>
              <span className="text-sm mt-2 text-center">{info.label}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}