import React from "react";

function StatusFilter({ onFilter }) {
  const statuses = ["All", "Available", "Limited", "Out of Stock"];

  const colors = {
    "All": "#64748b",
    "Available": "#22c55e",
    "Limited": "#facc15",
    "Out of Stock": "#ef4444"
  };

  return (
    <div style={{ textAlign: "center", margin: "10px 0" }}>
      {statuses.map((status) => (
        <button
          key={status}
          onClick={() => onFilter(status)}
          style={{
            background: colors[status],
            color: "white",
            border: "none",
            borderRadius: "20px",
            padding: "8px 16px",
            margin: "0 5px",
            cursor: "pointer",
            fontWeight: "bold",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            transition: "transform 0.2s",
          }}
          onMouseOver={e => e.currentTarget.style.transform = "scale(1.05)"}
          onMouseOut={e => e.currentTarget.style.transform = "scale(1)"}
        >
          {status}
        </button>
      ))}
    </div>
  );
}

export default StatusFilter;