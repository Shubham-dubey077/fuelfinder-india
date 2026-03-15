import React from "react";

// function to return color based on status
const getStatusColor = (status) => {
  if (status === "Available") return "#4ade80"; // green
  if (status === "Limited") return "#facc15";   // yellow
  if (status === "Out of Stock") return "#f87171"; // red
  return "#ccc";
};

function AgencyCard({ agency }) {  // <-- receive agency as a prop
  return (
    <div
      style={{
        borderRadius: "8px",
        padding: "12px",
        background: "#fff",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        gap: "6px"
      }}
    >
      <h3>{agency.name}</h3>
      <p>City: {agency.city}</p>
      <span
        style={{
          backgroundColor: getStatusColor(agency.status),
          padding: "4px 8px",
          borderRadius: "6px",
          color: "#000",
          fontWeight: "bold",
          width: "fit-content"
        }}
      >
        {agency.status}
      </span>
      {agency.distance && <p>Distance: {agency.distance}</p>}
    </div>
  );
}

export default AgencyCard;