import api from "./api";

const BASE_URL = "/habits";

export const getHabits = async () => {
  const res = await api.get(BASE_URL);
  return res.data;
};

export const createHabit = async (habitData) => {
  const res = await api.post(BASE_URL, habitData);
  return res.data;
};

export const deleteHabitApi = async (id) => {
  const res = await api.delete(`${BASE_URL}/${id}`);
  return res.data;
};

export const toggleHabitDoneApi = async (id) => {
  const res = await api.put(`${BASE_URL}/${id}/complete`);
  return res.data;
};