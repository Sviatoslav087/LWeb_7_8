import React, { useState } from 'react';

export default function InventoryForm({ initialData = {}, onSubmit, isEdit = false }) {
  const [name, setName] = useState(initialData.inventory_name || '');
  const [description, setDescription] = useState(initialData.description || '');
  const [photo, setPhoto] = useState(null);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Назва інвентарю є обов’язковою';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleTextSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({ inventory_name: name, description });
  };

  const handlePhotoSubmit = (e) => {
    e.preventDefault();
    if (!photo) return;
    const formData = new FormData();
    formData.append('photo', photo);
    onSubmit({ photoFormData: formData });
  };

  return (
    <div className="space-y-8 max-w-xl bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      {/* Секція Текстових Даних */}
      <form onSubmit={handleTextSubmit} className="space-y-4">
        <h3 className="text-lg font-semibold text-gray-800">{isEdit ? '1. Текстова інформація' : 'Загальні дані'}</h3>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Назва *</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            className={`w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none ${errors.name ? 'border-red-500' : 'border-gray-200'}`}
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Опис</label>
          <textarea 
            rows="4" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {!isEdit && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Зображення</label>
            <input 
              type="file" 
              onChange={(e) => setPhoto(e.target.files[0])}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-5 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
        )}

        <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-lg font-medium transition">
          {isEdit ? 'Зберегти текстові зміни' : 'Створити позицію'}
        </button>
      </form>

      {isEdit && (
        <form onSubmit={handlePhotoSubmit} className="pt-6 border-t border-gray-100 space-y-4">
          <h3 className="text-lg font-semibold text-gray-800">2. Оновлення фотокартки</h3>
          <div>
            <input 
              type="file" 
              onChange={(e) => setPhoto(e.target.files[0])}
              className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-amber-5 file:text-amber-700 hover:file:bg-amber-100"
            />
          </div>
          <button type="submit" disabled={!photo} className="w-full bg-amber-500 hover:bg-amber-600 text-white p-2.5 rounded-lg font-medium transition disabled:bg-gray-200 disabled:text-gray-400">
            Оновити лише зображення
          </button>
        </form>
      )}
    </div>
  );
}