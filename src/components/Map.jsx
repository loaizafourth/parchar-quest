import { MapContainer, TileLayer, Circle, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useState, useEffect } from 'react';
import L from 'leaflet';

// Soluciona íconos de Leaflet con Vite
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({ iconUrl, iconRetinaUrl, shadowUrl });

const ZONES = [
  { id: 'bulevar', name: 'Bulevar del Río', lat: 3.4516, lng: -76.5320, radius: 150 },
  { id: 'pance', name: 'Ecoparque Río Pance', lat: 3.3280, lng: -76.6470, radius: 200 },
  { id: 'sanantonio', name: 'San Antonio', lat: 3.4480, lng: -76.5400, radius: 150 },
  { id: 'granada', name: 'Granada', lat: 3.4610, lng: -76.5370, radius: 120 },
  { id: 'sanfernando', name: 'San Fernando', lat: 3.4400, lng: -76.5450, radius: 130 },
  { id: 'elpenon', name: 'El Peñón', lat: 3.4550, lng: -76.5350, radius: 100 },
  { id: 'lamerced', name: 'La Merced', lat: 3.4520, lng: -76.5380, radius: 110 },
];

function UserLocationMarker() {
  const [position, setPosition] = useState(null);
  const map = useMap();

  useEffect(() => {
    map.locate({ setView: true, maxZoom: 16 });
    const onLocation = (e) => setPosition(e.latlng);
    map.on('locationfound', onLocation);
    return () => map.off('locationfound', onLocation);
  }, [map]);

  return position ? (
    <Marker position={position}>
      <Popup>Estás aquí</Popup>
    </Marker>
  ) : null;
}

export default function Map() {
  return (
    <div className="rounded-2xl overflow-hidden h-72">
      <MapContainer center={[3.4516, -76.5320]} zoom={14} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {ZONES.map(zone => (
          <Circle
            key={zone.id}
            center={[zone.lat, zone.lng]}
            radius={zone.radius}
            pathOptions={{ color: '#f97316', fillColor: '#f97316', fillOpacity: 0.2 }}
          >
            <Popup>{zone.name}</Popup>
          </Circle>
        ))}
        <UserLocationMarker />
      </MapContainer>
    </div>
  );
}