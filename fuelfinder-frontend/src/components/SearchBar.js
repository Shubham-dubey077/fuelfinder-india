import React, { useState } from "react";

function SearchBar({ onSearch }) {

  const [location, setLocation] = useState("");


  return (
    <div className="search-box">

        <input type="text"
        placeholder="Enter city..."
        value={location}
        onChange={(e)=>setLocation(e.target.value)} />

        <button onClick={()=>onSearch(location)}>
            Search
        </button>
    </div>
  );
}

export default SearchBar;