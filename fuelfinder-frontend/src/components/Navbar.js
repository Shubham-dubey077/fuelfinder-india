import React from "react";

function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#1e40af",
        color: "white",
        padding: "14px 20px",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
      }}
    >
      <h1 style={{ margin: 0, fontSize: "24px" }}>FuelFinder India</h1>
    </nav>
  );
}

export default Navbar;