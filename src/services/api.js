import axios from "axios";

const API_URL = "http://localhost:3001/movies";

export const getMovies = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const createMovie = (data) =>
  axios.post(API_URL, data);

export const editMovie = (id, data) =>
  axios.put(`${API_URL}/${id}`, data);

export const removeMovie = (id) =>
  axios.delete(`${API_URL}/${id}`);
