const express = require("express");
const router = express.Router();
const Mandi = require("../models/mandi");
const { calculateProfit } = require("../services/profitEngine");

router.post("/", async (req, res) => {
  const { crop, quantity, vehicle } = req.body;

  const mandis = await Mandi.find(); // within 100km (mock)
  
  const results = mandis.map(mandi =>
    calculateProfit({
      mandi,
      crop,
      quantity,
      vehicle,
      distance: Math.floor(Math.random() * 90) + 10
    })
  );

  results.sort((a, b) => b.netProfit - a.netProfit);

  res.json(results);
});

module.exports = router;
