import axios from "axios";

export const optimizeTrip = (data) =>
  axios.post("http://localhost:5000/api/optimize", data);
