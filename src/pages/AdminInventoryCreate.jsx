import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useInventory } from '../store/InventoryContext';
import { inventoryApi } from '../services/inventoryApi';
import InventoryForm from '../components/inventory/InventoryForm';

export default function AdminInventoryCreate() {
  const navigate = useNavigate();
  const { fetchInventory } = useInventory();

  const handleCreateSubmit = async (formData) => {
    const data = new FormData();
    data.append('inventory_name', formData.inventory_name);
    data.append('description', formData.description);

    if (formData.photo) {
      data.append('photo', formData.photo);
    }

    try {
      await inventoryApi.create(data);
      await fetchInventory(); 
      navigate('/admin');     
    } catch (err) {
      alert(`Помилка створення: ${err.message}`);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <button 
          onClick={() => navigate('/admin')} 
          className="text-sm text-gray-500 hover:text-gray-700 font-medium mb-2 inline-block"
        >
          ← Назад до списку
        </button>
        <h2 className="text-2xl font-bold text-gray-900">Додавання нового інвентарю</h2>
        <p className="text-sm text-gray-500">Заповніть картку картку товару для реєстрації на складі</p>
      </div>

      <InventoryForm onSubmit={handleCreateSubmit} isEdit={false} />
    </div>
  );
}