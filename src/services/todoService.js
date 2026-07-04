import api from '../api/axiosInstance';

const BASE_PATH = '/api/v1/todos';

export const getTodos = async (params) => {
  const response = await api.get(BASE_PATH, { params });
  return response.data;
};

export const createTodo = async (data) => {
  const response = await api.post(BASE_PATH, data);
  return response.data;
};

export const updateTodo = async (id, data) => {
  const response = await api.put(`${BASE_PATH}/${id}`, data);
  return response.data;
};

export const deleteTodo = async (id) => {
  await api.delete(`${BASE_PATH}/${id}`);
};
