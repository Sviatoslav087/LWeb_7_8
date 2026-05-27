import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { InventoryProvider } from './store/InventoryContext';

import AdminInventory from './pages/AdminInventory';
import AdminInventoryCreate from './pages/AdminInventoryCreate';
import AdminInventoryEdit from './pages/AdminInventoryEdit';
import AdminInventoryDetails from './pages/AdminInventoryDetails';

import Gallery from './pages/Gallery';
import Favorites from './pages/Favorites';

function App() {
  return (
    <InventoryProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
          {/* Навігаційна панель */}
          <nav className="bg-slate-800 text-white p-4 shadow-md flex justify-between items-center">
            <h1 className="text-xl font-bold tracking-wide"> Складська Система</h1>
            <div className="space-x-6">
              <Link to="/" className="hover:text-blue-400 transition">Галерея</Link>
              <Link to="/favorites" className="hover:text-blue-400 transition">★ Улюблені</Link>
              <Link to="/admin" className="hover:text-blue-400 font-semibold border border-blue-400 px-3 py-1 rounded transition">Адмінка</Link>
            </div>
          </nav>

          
          <main className="flex-grow container mx-auto p-6">
            <Routes>
              <Route path="/" element={<Gallery />} />
              <Route path="/favorites" element={<Favorites />} />

              <Route path="/admin" element={<AdminInventory />} />
              <Route path="/admin/create" element={<AdminInventoryCreate />} />
              <Route path="/admin/edit/:id" element={<AdminInventoryEdit />} />
              <Route path="/admin/details/:id" element={<AdminInventoryDetails />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </InventoryProvider>
  );
}

export default App;