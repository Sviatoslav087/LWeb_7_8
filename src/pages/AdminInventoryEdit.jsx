import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useInventory } from '../store/InventoryContext';
import { inventoryApi } from '../services/inventoryApi';
import InventoryForm from '../components/inventory/InventoryForm';

export default function AdminInventoryEdit() {
  const { id } = useParams(); 
  const navigate = useNavigate();
  const { fetchInventory } = useInventory();
  
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Завантажуємо поточні даних
  useEffect(() => {
    const loadItem = async () => {
      try {
        const data = await inventoryApi.getById(id);
        setItem(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadItem();
  }, [id]);

  const handleEditSubmit = async (formDataPayload) => {
    try {
      if (formDataPayload.photoFormData) {
       
        await inventoryApi.updatePhoto(id, formDataPayload.photoFormData);
      } else {
       
        await inventoryApi.updateText(id, formDataPayload);
      }
      await fetchInventory(); 
      navigate('/admin');
    } catch (err) {
      alert(`Помилка оновлення: ${err.message}`);
    }
  };

  if (loading) return <div className="text-center py-10 text-gray-500">Завантаження даних для редагування...</div>;
  if (error) return <div className="text-center py-10 text-red-500">Помилка: {error}</div>;

  return (
    <div className="space-y-6">
      <div>
        <button 
          onClick={() => navigate('/admin')} 
          className="text-sm text-gray-500 hover:text-gray-700 font-medium mb-2 inline-block"
        >
          ← Скасувати редагування
        </button>
        <h2 className="text-2xl font-bold text-gray-900">Редагування позиції #{id}</h2>
        <p className="text-sm text-gray-500">Ви можете окремо змінити опис/назву або завантажити нове фото</p>
      </div>

      {item && (
        <InventoryForm 
          initialData={item} 
          onSubmit={handleEditSubmit} 
          isEdit={true} 
        />
      )}
    </div>
  );
}