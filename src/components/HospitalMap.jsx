import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useContext } from "react";
import { HospitalContext } from "../context/HospitalContext";
import "leaflet/dist/leaflet.css";

export default function HospitalMap() {
  const { hospitals } = useContext(HospitalContext);

  return (
    <MapContainer
      center={[20.5937, 78.9629]}
      zoom={5}
      style={{ height: "500px", width: "100%" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {hospitals.map((h) => (
        <Marker key={h.id} position={[h.lat, h.lng]}>
          <Popup>
            <b>{h.name}</b><br />
            {h.city}<br />
            Beds: {h.beds}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
