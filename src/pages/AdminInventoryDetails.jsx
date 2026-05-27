import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';

export default function AdminInventoryDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchItemDetails = async () => {
      try {
        const data = await inventoryApi.getById(id);
        setItem(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchItemDetails();
  }, [id]);

  if (loading) return <div className="text-center py-10 text-gray-500">Завантаження картки інвентарю...</div>;
  if (error) return <div className="text-center py-10 text-red-500">Сталася помилка: {error}</div>;
  if (!item) return <div className="text-center py-10 text-gray-500">Об'єкт не знайдено</div>;

  return (
    <div className="max-w-2xl bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6 mx-auto">
      <div className="flex justify-between items-center border-b pb-4">
        <div>
          <span className="text-xs font-bold text-blue-600 bg-blue-5 px-2.5 py-1 rounded-md uppercase tracking-wider">Картка інвентарю</span>
          <h2 className="text-2xl font-black text-gray-900 mt-2">{item.inventory_name}</h2>
        </div>
        <button 
          onClick={() => navigate('/admin')}
          className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-xl font-medium text-sm transition"
        >
          Назад до списку
        </button>
      </div>


      <div className="aspect-video w-full rounded-xl overflow-hidden bg-gray-50 border shadow-inner">
        <img 
          src={item.photo_url || `https://api.example.com/inventory/${item.id}/photo`} 
          alt={item.inventory_name} 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="space-y-2">
        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide">Внутрішній ID системи</h4>
        <p className="text-sm font-mono text-gray-700 bg-gray-50 p-2 rounded-md border inline-block">{item.id}</p>
      </div>

      <div className="space-y-2">
        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide">Детальний опис позиції</h4>
        <p className="text-gray-700 leading-relaxed bg-gray-50 p-4 rounded-xl border border-gray-100 whitespace-pre-wrap">
          {item.description || 'Для цього елемента опис ще не було внесено адміністратором складання.'}
        </p>
      </div>

      <div className="pt-4 border-t flex justify-end space-x-3">
        <button 
          onClick={() => navigate(`/admin/edit/${item.id}`)}
          className="bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-xl font-semibold text-sm transition"
        >
         Редагувать дані
        </button>
      </div>
    </div>
  );
}