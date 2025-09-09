import axios from "axios";

const API_URL = "http://localhost:3000/api/products";

export const getProducts = (params = {}) => {
  const queryParams = new URLSearchParams();

  if (params.page) queryParams.append("page", params.page);
  if (params.limit) queryParams.append("limit", params.limit);
  if (params.search) queryParams.append("search", params.search);
  if (params.category) queryParams.append("category", params.category);
  if (params.sortBy) queryParams.append("sortBy", params.sortBy);
  if (params.sortOrder) queryParams.append("sortOrder", params.sortOrder);

  const url = queryParams.toString()
    ? `${API_URL}?${queryParams.toString()}`
    : API_URL;
  return axios.get(url);
};

export const addProduct = (product) => axios.post(API_URL, product);
export const deleteProduct = (id) => axios.delete(`${API_URL}/${id}`);
export const updateProduct = (id, product) =>
  axios.put(`${API_URL}/${id}`, product);
