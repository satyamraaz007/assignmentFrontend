import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // replace after deployment
});

export default api;
