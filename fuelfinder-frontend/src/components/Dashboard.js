import React from "react";

function Dashboard({ agencies }) {
  const total = agencies.length;
  const outOfStock = agencies.filter(a => a.status === "Out of Stock").length;
  const limited = agencies.filter(a => a.status === "Limited").length;
  const nearest = agencies.find(a => a.nearest);

  const cardStyle = {
    flex: 1,
    padding: "16px",
    borderRadius: "8px",
    background: "#fff",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "6px"
  };

  const cardContainer = {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
    marginBottom: "20px"
  };

  return (
    <div style={cardContainer}>
      <div style={cardStyle}>
        <h3>Total Agencies</h3>
        <p>{total}</p>
      </div>
      <div style={{ ...cardStyle, background: "#f87171", color: "#fff" }}>
        <h3>Out of Stock</h3>
        <p>{outOfStock}</p>
      </div>
      <div style={{ ...cardStyle, background: "#facc15", color: "#000" }}>
        <h3>Limited</h3>
        <p>{limited}</p>
      </div>
      {nearest && (
        <div style={{ ...cardStyle, background: "#4ade80", color: "#000" }}>
          <h3>Nearest Agency</h3>
          <p>{nearest.name}</p>
        </div>
      )}
    </div>
  );
}

export default Dashboard;