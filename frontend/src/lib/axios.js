
import axios from "axios";

const api = axios.create({
  //baseURL: 'http://localhost:3000' 
  baseURL : 'https://mern-online-grocery-store-management-1inz.onrender.com'
});

export default api;
