import React, { useState } from 'react';
import { useFavorites } from '../hooks/useFavorites';
import InventoryCard from '../components/gallery/InventoryCard';
import InventoryQuickView from '../components/gallery/InventoryQuickView';

export default function Favorites() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const [selectedItem, setSelectedItem] = useState(null);

  if (favorites.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200">
        <p className="text-4xl">супер⭐</p>
        <h3 className="text-lg font-bold text-gray-700 mt-4">Список пустий</h3>
        <p className="text-gray-400 text-sm mt-1">Ви ще не додали жодного інструменту чи товару до обраного.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-gray-900">Ваші Улюблені Позиції</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {favorites.map(item => (
          <InventoryCard 
            key={item.id}
            item={item}
            isFavorite={isFavorite(item.id)}
            onFavoriteToggle={toggleFavorite}
            onQuickView={(i) => setSelectedItem(i)}
          />
        ))}
      </div>
      <InventoryQuickView item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}