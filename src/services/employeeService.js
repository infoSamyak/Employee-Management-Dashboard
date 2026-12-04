import axios from "axios";

const BASE_URL = "https://dummyjson.com";

const api = axios.create({
	baseURL: BASE_URL,
});

export const fetchEmployees = () => api.get("/users?limit=1000");

export const addEmployee = (data) => api.post("/users/add", data);
