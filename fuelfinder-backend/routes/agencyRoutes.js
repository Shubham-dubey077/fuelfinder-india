const express = require("express");
const router = express.Router();

const Agency = require("../models/Agency");

router.get("/", async (req, res) => {

  try {

    const agencies = await Agency.find();

    res.json(agencies);

  } catch (err) {

    res.status(500).json({ message: err.message });

  }

});


router.post("/", async (req, res) => {

  const agency = new Agency({

    name: req.body.name,
    city: req.body.city,
    status: req.body.status,
    lat: req.body.lat,
    lng: req.body.lng

  });

  try {

    const newAgency = await agency.save();

    res.status(201).json(newAgency);

  } catch (err) {

    res.status(400).json({ message: err.message });

  }

});

module.exports = router;