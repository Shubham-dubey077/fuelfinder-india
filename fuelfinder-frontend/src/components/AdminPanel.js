import React from "react";

function AdminPanel({ agencies, setAgencies }) {

  const handleStatusChange = (id, newStatus) => {
    const updated = agencies.map(a =>
      a.id === id ? { ...a, status: newStatus } : a
    );
    setAgencies(updated);
  };

  return (
    <div style={{ margin: "20px 0" }}>
      <h2>Admin Panel</h2>
      {agencies.map(a => (
        <div key={a.id} style={{ display: "flex", alignItems: "center", margin: "10px 0", padding: "10px", border: "1px solid #ccc", borderRadius: "8px" }}>
          <span style={{ flex: 2 }}>{a.name}</span>
          <select value={a.status} onChange={e => handleStatusChange(a.id, e.target.value)} style={{ flex: 1, padding: "4px", borderRadius: "4px" }}>
            <option value="Open">Open</option>
            <option value="Limited">Limited</option>
            <option value="Out of Stock">Out of Stock</option>
          </select>
        </div>
      ))}
    </div>
  );
}

export default AdminPanel;