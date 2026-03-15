import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import AgencyList from "./components/AgencyList";
import MapView from "./components/MapView";
import "./styles/App.css";
import Navbar from "./components/Navbar";
import StatusFilter from "./components/StatusFilter";
import Dashboard from "./components/Dashboard";
import Footer from "./components/Footer";
import AdminPanel from "./components/AdminPanel";


function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat/2) ** 2 +
    Math.cos(lat1 * Math.PI/180) *
    Math.cos(lat2 * Math.PI/180) *
    Math.sin(dLon/2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function App() {
  const [agencies, setAgencies] = useState([]);
  const [allAgencies, setAllAgencies] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  const outOfStockCount = agencies.filter(a => a.status === "Out of Stock").length;

  // Fetch from backend
  const fetchAgencies = () => {
    fetch("http://localhost:5000/api/agencies")
      .then(res => res.json())
      .then(data => {
        if (!Array.isArray(data)) data = []; // safety
        setAllAgencies(data);

        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(pos => {
            const lat = pos.coords.latitude;
            const lng = pos.coords.longitude;
            setUserLocation({ lat, lng });

            const updated = data.map(agency => {
              const distance = calculateDistance(lat, lng, agency.lat, agency.lng);
              return { ...agency, distance: distance.toFixed(2) + " km" };
            });

            updated.sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance));
            if (updated.length > 0) updated[0].nearest = true;

            setAgencies(updated);
            setLoading(false);
          });
        } else {
          setAgencies(data);
          setLoading(false);
        }
      })
      .catch(err => {
        console.error("Failed to fetch agencies", err);
        setAgencies([]);
        setAllAgencies([]);
        setLoading(false);
      });
  };

  // Run once on mount
  useEffect(() => {
    fetchAgencies();
  }, []);

  const searchLocation = location => {
    const filtered = allAgencies.filter(a =>
      a.city.toLowerCase().includes(location.toLowerCase())
    );
    setAgencies(filtered);
  };

  const filterStatus = status => {
    if (status === "All") return setAgencies(allAgencies);
    const filtered = allAgencies.filter(a => a.status === status);
    setAgencies(filtered);
  };

  if (loading) return <div style={{ textAlign: "center", marginTop: "50px" }}>Loading LPG Agencies...</div>;

  return (
    <div className="container">
      <Navbar />
      <div className="header">
        <h1>FuelFinder India</h1>
        <p>Find nearby LPG cylinder agencies easily</p>
      </div>

      {outOfStockCount >= 2 && (
        <div style={{ background: "#dc2626", color: "white", padding: "10px", margin: "10px" }}>
          ⚠ LPG shortage detected in nearby agencies
        </div>
      )}

      <Dashboard agencies={agencies} />
      <SearchBar onSearch={searchLocation} />
      <StatusFilter onFilter={filterStatus} />
      <AgencyList agencies={agencies} />
      <MapView agencies={agencies} userLocation={userLocation} />
      <AdminPanel agencies={agencies} setAgencies={setAgencies} />
      <Footer />
    </div>
  );
}

export default App;