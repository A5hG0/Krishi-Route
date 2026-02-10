export default function ProfitCards({ results }) {
  return (
    <div className="grid">
      {results.map((r, i) => (
        <div className={`card ${i === 0 ? "winner" : ""}`}>
          <h3>{r.mandi} {i === 0 && "⭐"}</h3>
          <p>Distance: {r.distance} km</p>
          <p>Revenue: ₹{r.revenue}</p>
          <p>Transport: ₹{r.transportCost}</p>
          <h2>Profit: ₹{r.netProfit}</h2>
        </div>
      ))}
    </div>
  );
}
