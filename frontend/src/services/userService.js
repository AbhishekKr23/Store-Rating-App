import api from "./api";

export const getStores = (params) => api.get("/user/stores", { params });
export const submitRating = (data) => api.post("/user/rating", data);
export const updateRating = (data) => api.put("/user/rating", data);
