import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import AgencyList from "./components/AgencyList";
import MapView from "./components/MapView";
import "./styles/App.css";
import Navbar from "./components/Navbar";
import StatusFilter from "./components/StatusFilter";
import Dashboard from "./components/Dashboard";
import AdminPanel from "./components/AdminPanel";
import Footer from "./components/Footer";


function calculateDistance(lat1, lon1, lat2, lon2) {

  const R = 6371;

  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;

  const a =
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1*Math.PI/180) *
    Math.cos(lat2*Math.PI/180) *
    Math.sin(dLon/2) *
    Math.sin(dLon/2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

  return R * c;
}

function App() {

  const [agencies, setAgencies] = useState([]);
  const [allAgencies, setAllAgencies] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  

  const outOfStockCount = agencies.filter(
    (agency) => agency.status === "Out of Stock"
  ).length;


  useEffect(() => {

    fetch("http://localhost:5000/api/agencies")
    .then(res => res.json())
    .then(data => {


      if (navigator.geolocation) {

        navigator.geolocation.getCurrentPosition((position) => {

          const lat = position.coords.latitude;
          const lng = position.coords.longitude;

          setUserLocation({ lat, lng });

          const updatedAgencies = data.map((agency) => {

            const distance = calculateDistance(
              lat,
              lng,
              agency.lat,
              agency.lng
            );

            return {
              ...agency,
              distance: distance.toFixed(2) + " km"
            };

          });

          updatedAgencies.sort(
            (a,b) => parseFloat(a.distance) - parseFloat(b.distance)
          );

          if(updatedAgencies.length > 0){
            updatedAgencies[0].nearest = true;
          }
          setAgencies(updatedAgencies);

        });

      } else {

        setAgencies(data);
        setAllAgencies(data);

      }

    })
    .catch((err) => console.log(err));

  }, []);


  const searchLocation = (location) => {

    const filtered = allAgencies.filter((agency) =>
      agency.city.toLowerCase().includes(location.toLowerCase())
    );

    setAgencies(filtered);

  };


  const filterStatus = (status) => {

    if (status === "All") {
      setAgencies(allAgencies);
      return;
    }

    const filtered = allAgencies.filter(
      (agency) => agency.status === status
    );

    setAgencies(filtered);

  };


  return (
    <div className="container">

      <Navbar/>

      <div className="header">
        <h1>FuelFinder India</h1>
        <p>Find nearby LPG cylinder agencies easily</p>
      </div>

      {outOfStockCount >= 2 && (
        <div style={{
          background: "#dc2626",
          color: "white",
          padding: "10px",
          margin: "10px"
        }}>
          ⚠ LPG shortage detected in nearby agencies
        </div>
      )}

      <Dashboard agencies={agencies} />

      <SearchBar onSearch={searchLocation} />

      <StatusFilter onFilter={filterStatus} />

      <AgencyList agencies={agencies} />

      <MapView agencies={agencies} userLocation={userLocation} />

      <AdminPanel />
      <Footer />

    </div>
  );
}

export default App;