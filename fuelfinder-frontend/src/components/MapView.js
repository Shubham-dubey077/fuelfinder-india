import React from "react";
import L from "leaflet";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";


// ICONS FOR LPG STATUS
const greenIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
  iconSize: [32, 32]
});

const yellowIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/yellow-dot.png",
  iconSize: [32, 32]
});

const redIcon = new L.Icon({
  iconUrl: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
  iconSize: [32, 32]
});


// FUNCTION TO SELECT ICON BASED ON STATUS
const getIcon = (status) => {

  if (status === "Available") return greenIcon;

  if (status === "Limited") return yellowIcon;

  return redIcon;

};


function MapView({ agencies, userLocation }) {

  const center = userLocation
    ? [userLocation.lat, userLocation.lng]
    : [25.4358, 81.8463];

  return (
    <MapContainer
      center={center}
      zoom={7}
      style={{ height: "400px", width: "80%", margin: "20px auto" }}
    >

      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* USER LOCATION */}
      {userLocation && (
        <Marker position={[userLocation.lat, userLocation.lng]}>
          <Popup>Your Location</Popup>
        </Marker>
      )}

      {/* LPG AGENCIES */}
      {agencies.map((agency, index) => (
        <Marker
          key={index}
          position={[agency.lat, agency.lng]}
          icon={getIcon(agency.status)}
        >
          <Popup>
            <b>{agency.name}</b>
            <br />
            City: {agency.city}
            <br />
            Status: {agency.status}
            <br />
            Distance: {agency.distance || "Unknown"}
            <br/>
            {agency.nearest && (
              <span style={{color:"green", fontWeight:"bold"}}>
                ⭐ Nearest Agency
              </span>
            )}
          </Popup>
        </Marker>
      ))}

    </MapContainer>
  );
}

export default MapView;