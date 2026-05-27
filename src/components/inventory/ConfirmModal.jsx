import React from 'react';

export default function ConfirmModal({ isOpen, title, onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-xl max-w-sm w-full mx-4">
        <h3 className="text-lg font-bold text-gray-900 mb-2">Підтвердження дії</h3>
        <p className="text-sm text-gray-600 mb-6">{title}</p>
        <div className="flex justify-end space-x-3">
          <button onClick={onCancel} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition">
            Скасувати
          </button>
          <button onClick={onConfirm} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition">
            Видалити
          </button>
        </div>
      </div>
    </div>
  );
}