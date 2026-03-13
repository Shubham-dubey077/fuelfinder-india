const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Agency = require("./models/Agency");

const app = express();

app.use(cors());
app.use(express.json());

/* ---------------- MongoDB Connection ---------------- */

mongoose.connect("mongodb://127.0.0.1:27017/fuelfinder")
.then(() => {
  console.log("MongoDB Connected");
})
.catch((err) => {
  console.log(err);
});
/* ---------------- Routes ---------------- */

// Test Route
app.get("/", (req, res) => {
  res.send("FuelFinder Backend Running");
});


/* -------- GET all agencies -------- */

app.get("/api/agencies", async (req, res) => {
  try {
    const agencies = await Agency.find();
    res.json(agencies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


/* -------- ADD new agency -------- */

app.post("/api/agencies", async (req, res) => {
  try {

    const agency = new Agency({
      name: req.body.name,
      city: req.body.city,
      status: req.body.status,
      lat: req.body.lat,
      lng: req.body.lng
    });

    const savedAgency = await agency.save();

    res.json(savedAgency);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/agencies/:id", async (req, res) => {
  try {

    const updatedAgency = await Agency.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { returnDocument: "after"  }
    );

    res.json(updatedAgency);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* -------- DELETE agency -------- */

app.delete("/api/agencies/:id", async (req, res) => {
  try {

    await Agency.findByIdAndDelete(req.params.id);

    res.json({ message: "Agency deleted" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


/* ---------------- Server ---------------- */

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});