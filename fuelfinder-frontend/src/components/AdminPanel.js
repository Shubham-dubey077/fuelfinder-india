import React, { useState, useEffect } from "react";

function AdminPanel() {

  const [agencies, setAgencies] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/agencies")
      .then(res => res.json())
      .then(data => setAgencies(data));
  }, []);

  const updateStatus = async (id, status) => {

    await fetch(`http://localhost:5000/api/agencies/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ status })
    });

    window.location.reload();

  };

  return (
    <div style={{padding:"20px"}}>

      <h2>Admin Panel</h2>

      {agencies.map((agency) => (

        <div key={agency._id} style={{marginBottom:"10px"}}>

          <b>{agency.name}</b> — {agency.status}

          <select
            onChange={(e)=>updateStatus(agency._id, e.target.value)}
            defaultValue=""
          >

            <option value="" disabled>Update Status</option>
            <option value="Available">Available</option>
            <option value="Limited">Limited</option>
            <option value="Out of Stock">Out of Stock</option>

          </select>

        </div>

      ))}

    </div>
  );
}

export default AdminPanel;