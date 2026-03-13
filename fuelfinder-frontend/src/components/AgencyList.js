import React from "react";
import AgencyCard from "./AgencyCard";

function AgencyList({ agencies }) {

  return (
    <div>
      <h2>Nearby LPG Agencies</h2>

      {agencies.length === 0 ? (
        <p>No agencies found.</p>
      ) : (
        agencies.map((agency, index) => (
          <AgencyCard
            key={index}
            name={agency.name}
            city={agency.city}
            status={agency.status}
            distance={agency.distance}
          />
        ))
      )}

    </div>
  );
}

export default AgencyList;