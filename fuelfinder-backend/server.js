const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let agencies = [
  { id: 1, name: "HP Gas Station", city: "Lucknow", status: "Open", lat: 26.8467, lng: 80.9462 },
  { id: 2, name: "Indian Oil Station", city: "Kanpur", status: "Out of Stock", lat: 26.4499, lng: 80.3319 },
  { id: 3, name: "Bharat Gas Agency", city: "Prayagraj", status: "Open", lat: 25.4358, lng: 81.8463 },
];

app.get("/", (req, res) => {
  res.send("FuelFinder Backend Running");
});

app.get("/api/agencies", (req, res) => {
  res.json(agencies);
});

app.post("/api/agencies", (req, res) => {
  const newAgency = {
    id: Date.now(),
    name: req.body.name,
    city: req.body.city,
    status: req.body.status,
    lat: req.body.lat,
    lng: req.body.lng,
  };
  agencies.push(newAgency);
  res.json(newAgency);
});

app.put("/api/agencies/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = agencies.findIndex(a => a.id === id);
  if (index === -1) return res.status(404).json({ error: "Agency not found" });
  agencies[index].status = req.body.status;
  res.json(agencies[index]);
});

app.delete("/api/agencies/:id", (req, res) => {
  const id = parseInt(req.params.id);
  agencies = agencies.filter(a => a.id !== id);
  res.json({ message: "Agency deleted" });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});