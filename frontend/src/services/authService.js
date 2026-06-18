import api from "./api";

export const login = (email, password) => api.post("/auth/login", { email, password });
export const signup = (name, email, address, password) => api.post("/auth/signup", { name, email, address, password });
export const changePassword = (oldPassword, newPassword) => api.put("/auth/change-password", { oldPassword, newPassword });
