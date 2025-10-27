import axios from "axios"

// Ensure we use the correct axios option name: baseURL (not baseUrl)
const api = axios.create({
  baseURL: "http://localhost:5001/api"
})

export default api