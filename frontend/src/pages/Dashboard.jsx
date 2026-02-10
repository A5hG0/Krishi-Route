import { useState } from "react";
import TripForm from "../components/TripForm";
import ProfitCards from "../components/ProfitCards";
import { optimizeTrip } from "../api";

export default function Dashboard() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const runOptimization = async (data) => {
    try {
      setLoading(true);
      setError("");

      const res = await optimizeTrip(data);
      setResults(res.data);

    } catch (err) {
      console.error(err);
      setError("Backend not reachable or API error");
    } finally {
      setLoading(false);
    }
  };

  return (
  <div style={{ padding: "80px 20px 20px" }}>
    <h1>Krishi-Route 🌾</h1>
    <p>Find the most profitable mandi, not the nearest one.</p>

    <TripForm onSubmit={runOptimization} />

    {results.length > 0 && <ProfitCards results={results} />}
  </div>
);

}
