import { motion } from 'framer-motion';
import { Music4, UtensilsCrossed, Mic2, QrCode, Camera, AudioLines } from 'lucide-react';
import { isInsideGeofence } from '../utils/haversine';
import { useState, useEffect } from 'react';

// Mapeo de tipo de reto a icono Lucide
const typeIcons = {
  'Salsa-Quest': Music4,
  'Gastro-Quest': UtensilsCrossed,
  'Audio-Quest': Mic2,
};

// Iconos dinámicos para validadores (por nombre)
const validatorIcons = {
  QR: QrCode,
  Foto: Camera,
  Audio: AudioLines,
};

const ZONES_COORDS = {
  bulevar: { lat: 3.4516, lng: -76.5320, radius: 150 },
  pance: { lat: 3.3280, lng: -76.6470, radius: 200 },
  sanantonio: { lat: 3.4480, lng: -76.5400, radius: 150 },
  granada: { lat: 3.4610, lng: -76.5370, radius: 120 },
  sanfernando: { lat: 3.4400, lng: -76.5450, radius: 130 },
  elpenon: { lat: 3.4550, lng: -76.5350, radius: 100 },
  lamerced: { lat: 3.4520, lng: -76.5380, radius: 110 },
};

export default function ChallengeCard({ challenge, done, onComplete }) {
  const [userCoords, setUserCoords] = useState(null);
  const [inZone, setInZone] = useState(false);

  useEffect(() => {
    navigator.geolocation?.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setUserCoords({ lat: latitude, lng: longitude });
      },
      () => {},
      { enableHighAccuracy: true }
    );
  }, []);

  useEffect(() => {
    if (userCoords) {
      const zone = ZONES_COORDS[challenge.zoneId];
      if (zone) {
        const inside = isInsideGeofence(
          userCoords.lat,
          userCoords.lng,
          zone.lat,
          zone.lng,
          zone.radius
        );
        setInZone(inside);
      }
    }
  }, [userCoords, challenge.zoneId]);

  const TypeIcon = typeIcons[challenge.type] || Music4;

  return (
    <motion.article
      whileHover={{ scale: 1.03, boxShadow: '0 0 25px #f97316' }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      className={`
        relative overflow-hidden rounded-2xl border-2 backdrop-blur-md bg-black/40 p-5
        transition-colors duration-300
        ${
          done
            ? 'border-green-400 shadow-neon-orange'
            : inZone
            ? 'border-salsa-yellow shadow-glass'
            : 'border-white/20 shadow-glass'
        }
      `}
    >
      {/* Brillo de neón movible en estado activo */}
      {!done && inZone && (
        <motion.div
          className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-salsa-yellow/20 via-salsa-orange/20 to-salsa-purple/20 blur-xl"
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ repeat: Infinity, duration: 2 }}
        />
      )}

      <div className="relative z-10 flex flex-col gap-4">
        {/* Encabezado con icono y título */}
        <div className="flex items-start gap-3">
          <span className="p-2 rounded-full bg-salsa-orange/30 text-salsa-yellow">
            <TypeIcon size={28} strokeWidth={1.8} />
          </span>
          <h3 className="text-xl font-display text-salsa-yellow drop-shadow-lg">
            {challenge.title}
          </h3>
        </div>

        {/* Descripción con fuente secundaria */}
        <p className="text-sm text-white/80 font-body leading-relaxed">
          {challenge.description}
        </p>

        {/* Badge de tipo y XP */}
        <div className="flex justify-between items-center">
          <span className="bg-salsa-orange/70 text-black px-3 py-1 rounded-full text-xs font-bold font-body uppercase tracking-wide">
            {challenge.type}
          </span>
          <span className="text-salsa-yellow font-display text-lg">
            +{challenge.xp} XP
          </span>
        </div>

        {/* Botones de validación con iconos */}
        <div className="flex gap-2 flex-wrap mt-2">
          {challenge.validators.map((v) => {
            const ValidIcon = validatorIcons[v] || QrCode;
            return (
              <motion.button
                key={v}
                disabled={done || !inZone}
                onClick={onComplete}
                whileHover={
                  !done && inZone
                    ? { scale: 1.1, boxShadow: '0 0 20px #dc2626' }
                    : {}
                }
                whileTap={{ scale: 0.9 }}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold font-body
                  transition duration-300
                  ${
                    done
                      ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
                      : !inZone
                      ? 'bg-gray-600/50 text-gray-400 cursor-not-allowed'
                      : 'bg-salsa-red text-white hover:bg-salsa-orange hover:text-black shadow-neon-red'
                  }
                `}
              >
                <ValidIcon size={16} />
                {done ? '✔ Completo' : v}
              </motion.button>
            );
          })}
        </div>

        {/* Aviso de proximidad */}
        {!done && !inZone && userCoords && (
          <p className="text-xs text-red-300 font-body flex items-center gap-1 mt-1">
            <span className="inline-block w-3 h-3 rounded-full bg-red-400 animate-pulse" />
            Acércate a la zona del reto
          </p>
        )}
      </div>
    </motion.article>
  );
}