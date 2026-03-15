import React, { useState } from "react";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ textAlign: "center", margin: "20px 0" }}
    >
      <input
        type="text"
        placeholder="Search by city..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: "10px 14px",
          width: "250px",
          borderRadius: "20px",
          border: "1px solid #ccc",
          outline: "none",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
        }}
      />
      <button
        type="submit"
        style={{
          marginLeft: "10px",
          padding: "10px 16px",
          borderRadius: "20px",
          border: "none",
          background: "#1e40af",
          color: "white",
          cursor: "pointer",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
        }}
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;