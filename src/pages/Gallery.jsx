import React, { useState } from 'react';
import { useInventory } from '../store/InventoryContext';
import { useFavorites } from '../hooks/useFavorites';
import InventoryCard from '../components/gallery/InventoryCard';
import InventoryQuickView from '../components/gallery/InventoryQuickView';

export default function Gallery() {
  const { inventory, loading, error } = useInventory();
  const { toggleFavorite, isFavorite } = useFavorites();
  const [selectedItem, setSelectedItem] = useState(null);

  if (error) return <div className="text-center py-20 text-red-500">{error}</div>;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Каталог Складу</h2>
        <p className="text-gray-500 mt-1">Доступні ресурси інвентарю в режимі реального часу</p>
      </div>

      {loading ? (
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(n => (
            <div key={n} className="bg-white rounded-2xl h-64 animate-pulse border border-gray-100" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {inventory.map(item => (
            <InventoryCard 
              key={item.id}
              item={item}
              isFavorite={isFavorite(item.id)}
              onFavoriteToggle={toggleFavorite}
              onQuickView={(i) => setSelectedItem(i)}
            />
          ))}
        </div>
      )}

      <InventoryQuickView item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}