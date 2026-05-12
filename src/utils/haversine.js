/**
 * Calcula distancia en metros entre dos coordenadas usando la fórmula de Haversine.
 */
export function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000; // radio Tierra en metros
  const toRad = (deg) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Verifica si el usuario está dentro de la geocerca (círculo de radio definido).
 */
export function isInsideGeofence(userLat, userLon, zoneLat, zoneLon, radiusMeters = 100) {
  const dist = haversineDistance(userLat, userLon, zoneLat, zoneLon);
  return dist <= radiusMeters;
}