import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useInventory } from '../store/InventoryContext';
import InventoryTable from '../components/inventory/InventoryTable';

export default function AdminInventory() {
  const navigate = useNavigate();
  const { inventory, loading, error, fetchInventory } = useInventory();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Панель Управління Складом</h2>
          <p className="text-sm text-gray-500">Повний контроль над поточним інвентарем</p>
        </div>
        <button 
          onClick={() => navigate('/admin/create')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition"
        >
          + Додати нову позицію
        </button>
      </div>

      <InventoryTable 
        data={inventory} 
        loading={loading} 
        error={error} 
        onRefresh={fetchInventory} 
      />
    </div>
  );
}