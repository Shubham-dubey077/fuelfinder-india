import React from "react";
import { MapContainer, TileLayer, Marker, Popup, CircleMarker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import "./MapView.css";
import L from "leaflet";

function MapView({ agencies, userLocation }) {

  const getMarkerColor = (status) => {
    if (status === "Open") return "marker-green";
    if (status === "Limited") return "marker-yellow";
    if (status === "Out of Stock") return "marker-red";
    return "marker-yellow";
  };

  const customIcon = (status) =>
    L.divIcon({
      className: getMarkerColor(status),
      iconSize: [16, 16],
    });

  return (
    <MapContainer
      center={userLocation ? [userLocation.lat, userLocation.lng] : [26.8467, 80.9462]}
      zoom={12}
      scrollWheelZoom={true}
      style={{ height: "500px", width: "100%", marginBottom: "20px" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />

      {/* Current Location */}
      {userLocation && (
        <CircleMarker
          center={[userLocation.lat, userLocation.lng]}
          radius={10}
          pathOptions={{ color: "#2563eb", fillColor: "#2563eb", fillOpacity: 0.8 }}
        />
      )}

      {/* Agencies */}
      {agencies.map((agency) => (
        <Marker
          key={agency.id}
          position={[agency.lat, agency.lng]}
          icon={customIcon(agency.status)}
        >
          <Popup>
            <b>{agency.name}</b>
            <br />
            Status: {agency.status}
            <br />
            City: {agency.city}
            {agency.distance && <><br />Distance: {agency.distance}</>}
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

export default MapView;