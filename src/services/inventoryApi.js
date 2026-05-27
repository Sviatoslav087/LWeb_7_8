const BASE_URL = 'https://localhost:5173/'; 

export const inventoryApi = {

  getAll: async () => {
    const res = await fetch(`${BASE_URL}/inventory`);
    if (!res.ok) throw new Error('Помилка завантаження даних');
    return res.json();
  },

  getById: async (id) => {
    const res = await fetch(`${BASE_URL}/inventory/${id}`);
    if (!res.ok) throw new Error('Помилка завантаження деталей');
    return res.json();
  },

  create: async (formData) => {
    const res = await fetch(`${BASE_URL}/register`, {
      method: 'POST',
      body: formData, // Передаємо як formData, а не JSON
    });
    if (!res.ok) throw new Error('Помилка створення запису');
    return res.json();
  },

  updateText: async (id, data) => {
    const res = await fetch(`${BASE_URL}/inventory/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error('Помилка оновлення тексту');
    return res.json();
  },

  updatePhoto: async (id, formData) => {
    const res = await fetch(`${BASE_URL}/inventory/${id}/photo`, {
      method: 'PUT',
      body: formData,
    });
    if (!res.ok) throw new Error('Помилка оновлення фотографії');
    return res.json();
  },

  delete: async (id) => {
    const res = await fetch(`${BASE_URL}/inventory/${id}`, {
      method: 'DELETE',
    });
    if (!res.ok) throw new Error('Помилка видалення');
    return res.json();
  }
};