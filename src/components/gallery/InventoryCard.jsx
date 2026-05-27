import React from 'react';

export default function InventoryCard({ item, isFavorite, onFavoriteToggle, onQuickView }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden group flex flex-col">
      <div className="relative overflow-hidden aspect-video bg-gray-50">
        <img 
          src={item.photo_url || `https://api.example.com/inventory/${item.id}/photo`} 
          alt={item.inventory_name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <button 
          onClick={(e) => { e.stopPropagation(); onFavoriteToggle(item); }}
          className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-md rounded-full shadow-md text-xl hover:bg-white transition"
        >
          {isFavorite ? '❤️' : '🖤'}
        </button>
      </div>

      <div className="p-5 flex-grow flex flex-col justify-between">
        <h4 className="text-lg font-bold text-gray-800 line-clamp-1 mb-3">{item.inventory_name}</h4>
        <button 
          onClick={() => onQuickView(item)}
          className="w-full text-center bg-gray-900 hover:bg-slate-800 text-white text-sm py-2 rounded-xl font-medium transition"
        >
          Швидкий перегляд
        </button>
      </div>
    </div>
  );
}