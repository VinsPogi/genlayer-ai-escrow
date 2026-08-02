import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [buyer, setBuyer] = useState("");
  const [seller, setSeller] = useState("");
  const [amount, setAmount] = useState("");
  const [result, setResult] = useState(null);

  const createEscrow = async () => {
    try {
      const response = await axios.post(
        "http://localhost:5000/create-escrow",
        {
          buyer,
          seller,
          amount,
        }
      );

      console.log(response.data);
setResult(response.data);
    } catch (error) {
      alert("Error connecting to backend");
      console.log(error);
    }
  };

  return (
    <div className="container">
      <h1>🔒 GenLayer AI Escrow</h1>

      <input
        placeholder="Buyer Name"
        value={buyer}
        onChange={(e) => setBuyer(e.target.value)}
      />

      <input
        placeholder="Seller Name"
        value={seller}
        onChange={(e) => setSeller(e.target.value)}
      />

      <input
        placeholder="Amount (USD)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={createEscrow}>
        Create Escrow
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>{result.message}</h3>
          <p><b>Buyer:</b> {result.escrow.buyer}</p>
<p><b>Seller:</b> {result.escrow.seller}</p>
<p><b>Amount:</b> ${result.escrow.amount}</p>
<p><b>Risk Score:</b> {result.escrow.riskScore}</p>
<p><b>Status:</b> {result.escrow.status}</p>
<p><b>AI Decision:</b> {result.escrow.aiDecision}</p>
        </div>
      )}
    </div>
  );
}

export default App;