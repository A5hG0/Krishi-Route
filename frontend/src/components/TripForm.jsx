import { useState } from "react";

export default function TripForm({ onSubmit }) {
  const [form, setForm] = useState({
    crop: "onion",
    quantity: 10,
    vehicle: "truck"
  });

  return (
    <div style={{ margin: "20px 0" }}>
      <h3>Trip Details</h3>

      <label>
        Crop:
        <select
          value={form.crop}
          onChange={(e) =>
            setForm({ ...form, crop: e.target.value })
          }
        >
          <option value="onion">Onion</option>
          <option value="wheat">Wheat</option>
          <option value="tomato">Tomato</option>
        </select>
      </label>

      <br />

      <label>
        Quantity (quintals):
        <input
          type="number"
          value={form.quantity}
          onChange={(e) =>
            setForm({ ...form, quantity: Number(e.target.value) })
          }
        />
      </label>

      <br />

      <label>
        Vehicle:
        <select
          value={form.vehicle}
          onChange={(e) =>
            setForm({ ...form, vehicle: e.target.value })
          }
        >
          <option value="tractor">Tractor</option>
          <option value="tataAce">Tata Ace</option>
          <option value="truck">Truck</option>
        </select>
      </label>

      <br /><br />

      <button
        onClick={() => {
          if (typeof onSubmit === "function") {
            onSubmit(form);
          } else {
            console.error("onSubmit is not a function");
          }
        }}
      >
        Find Best Mandi
      </button>
    </div>
  );
}
