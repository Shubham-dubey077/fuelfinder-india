import React from "react";

function AgencyCard({ name, city, status, distance }) {

  let statusClass = "available";

  if (status === "Limited") statusClass = "limited";
  if (status === "Out of Stock") statusClass = "out";

  return (
    <div className="agency-card">

      <h3>{name}</h3>

      <p>{city}</p>

      <p>Distance: {distance}</p>

      <p className={statusClass}>
        Status: {status}
      </p>

    </div>
  );
}

export default AgencyCard;