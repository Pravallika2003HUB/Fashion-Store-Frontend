import axios from "axios";

const api = axios.create({
 baseURL: "https://fashion-store-backend-2-t4q1.onrender.com/"
});

export default api;
