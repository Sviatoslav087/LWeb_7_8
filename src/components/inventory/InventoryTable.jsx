import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { inventoryApi } from '../../services/inventoryApi';
import ConfirmModal from './ConfirmModal';

export default function InventoryTable({ data, loading, error, onRefresh }) {
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await inventoryApi.delete(selectedId);
      onRefresh(); 
    } catch (err) {
      alert(err.message);
    } finally {
      setModalOpen(false);
    }
  };

  if (loading) return <div className="text-center py-10 text-gray-500 font-medium">Завантаження інвентарю...</div>;
  if (error) return <div className="text-center py-10 text-red-500 font-medium">Сталася помилка: {error}</div>;
  if (data.length === 0) return <div className="text-center py-10 text-gray-400">Склад порожній. Додайте перший товар!</div>;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100 text-gray-600 font-semibold text-sm">
            <th className="p-4">Фото</th>
            <th className="p-4">Назва інвентарю</th>
            <th className="p-4">Опис</th>
            <th className="p-4 text-right">Дії</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50 text-sm text-gray-700">
          {data.map((item) => (
            <tr key={item.id} className="hover:bg-gray-50/70 transition">
              <td className="p-4">
                <img 
                  src={item.photo_url || `https://api.example.com/inventory/${item.id}/photo`} 
                  alt={item.inventory_name} 
                  className="w-12 h-12 object-cover rounded-lg bg-gray-100"
                />
              </td>
              <td className="p-4 font-medium text-gray-900">{item.inventory_name}</td>
              <td className="p-4 max-w-xs truncate text-gray-500">{item.description}</td>
              <td className="p-4 text-right space-x-2">
                <button onClick={() => navigate(`/admin/details/${item.id}`)} className="text-blue-600 hover:text-blue-800 font-medium transition">Переглянути</button>
                <button onClick={() => navigate(`/admin/edit/${item.id}`)} className="text-amber-600 hover:text-amber-800 font-medium transition">Редагувати</button>
                <button onClick={() => handleDeleteClick(item.id)} className="text-red-600 hover:text-red-800 font-medium transition">Видалити</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <ConfirmModal 
        isOpen={modalOpen}
        title="Ви впевнені, що хочете остаточно видалити цю позицію з бази даних складу?"
        onConfirm={handleConfirmDelete}
        onCancel={() => setModalOpen(false)}
      />
    </div>
  );
}