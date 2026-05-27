import React from 'react';

export default function InventoryQuickView({ item, onClose }) {
  if (!item) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">

      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs transition-opacity" onClick={onClose} />
      
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl p-6 flex flex-col h-full animate-slide-in">
          <div className="flex justify-between items-center border-b pb-4 mb-6">
            <h3 className="text-xl font-bold text-gray-900">Деталі інвентарю</h3>
            <button onClick={onClose} className="text-2xl text-gray-400 hover:text-gray-600">×</button>
          </div>

          <div className="space-y-6 flex-grow overflow-y-auto">
            <img 
              src={item.photo_url || `https://api.example.com/inventory/${item.id}/photo`} 
              alt={item.inventory_name} 
              className="w-full aspect-video object-cover rounded-xl shadow-inner border"
            />
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Назва</label>
              <h2 className="text-2xl font-black text-gray-800 mt-1">{item.inventory_name}</h2>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-gray-400">Опис</label>
              <p className="text-gray-600 mt-2 bg-gray-50 p-4 rounded-xl leading-relaxed whitespace-pre-wrap">{item.description || 'Опис відсутній для цього об’єкта.'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}