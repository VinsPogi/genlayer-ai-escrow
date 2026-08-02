const express = require("express");
const cors = require("cors");

console.log("BACKEND VERSION: 12345");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("GenLayer AI Escrow Backend is running!");
});
app.post("/create-escrow", (req, res) => {
  console.log("=== CREATE ESCROW CALLED ===");

  const { buyer, seller, amount } = req.body;

  console.log("Amount received:", amount, typeof amount);

  let riskScore = 0;

  if (Number(amount) > 500) {
    riskScore += 50;
  }

  if (buyer.toLowerCase() === seller.toLowerCase()) {
    riskScore += 50;
  }

  console.log("Risk Score:", riskScore);

  const status =
    riskScore >= 50
      ? "Needs Manual Review ⚠️"
      : "AI Approved ✅";
      let aiDecision = "";

if (riskScore >= 50) {
  aiDecision =
    "AI detected a high-risk transaction. Manual review is recommended.";
} else {
  aiDecision =
    "AI detected a low-risk transaction. Safe to proceed.";
}

  console.log("Status:", status);
console.log({
  buyer,
  seller,
  amount,
  riskScore,
  status,
  aiDecision,
});
  res.json({
  success: true,
  message: "THIS IS THE NEW BACKEND",
  escrow: {
    buyer,
    seller,
    amount,
    riskScore,
    status,
    aiDecision,
  },
});
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});