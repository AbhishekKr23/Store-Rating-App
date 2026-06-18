import api from "./api";

export const getDashboard = () => api.get("/admin/dashboard");
export const getUsers = (params) => api.get("/admin/users", { params });
export const getUserById = (id) => api.get(`/admin/users/${id}`);
export const createUser = (data) => api.post("/admin/users", data);
export const createStore = (data) => api.post("/admin/stores", data);
export const getStores = (params) => api.get("/admin/stores", { params });
export const getStoreOwners = () => api.get("/admin/store-owners");
