import React, { useState, useEffect } from 'react';
import { X, Plus, Edit3 } from 'lucide-react';
import { useShoppingList } from '../contexts/ShoppingListContext';
import { ShoppingItem } from '../types';

interface AddItemFormProps {
  listId: string;
  item?: ShoppingItem;
  onClose: () => void;
  onAdded: () => void;
}

const AddItemForm: React.FC<AddItemFormProps> = ({ listId, item, onClose, onAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    quantity: 1,
    brand: '',
    characteristics: '',
    expiryDate: ''
  });
  const [error, setError] = useState('');
  
  const { addItemToList, updateItem } = useShoppingList();
  const isEditing = !!item;

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name,
        quantity: item.quantity,
        brand: item.brand || '',
        characteristics: item.characteristics || '',
        expiryDate: item.expiryDate || ''
      });
    }
  }, [item]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      setError('Por favor, informe o nome do item.');
      return;
    }

    if (formData.quantity < 1) {
      setError('A quantidade deve ser maior que zero.');
      return;
    }

    if (isEditing && item) {
      updateItem(listId, item.id, {
        name: formData.name.trim(),
        quantity: formData.quantity,
        brand: formData.brand.trim() || undefined,
        characteristics: formData.characteristics.trim() || undefined,
        expiryDate: formData.expiryDate || undefined
      });
    } else {
      addItemToList(listId, {
        name: formData.name.trim(),
        quantity: formData.quantity,
        brand: formData.brand.trim() || undefined,
        characteristics: formData.characteristics.trim() || undefined,
        expiryDate: formData.expiryDate || undefined
      });
    }
    
    onAdded();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'quantity' ? parseInt(value) || 1 : value
    });
    setError('');
  };

  return (
    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h3 className="text-xl font-bold text-gray-900">
              {isEditing ? 'Editar Item' : 'Novo Item'}
            </h3>
            <p className="text-gray-600 text-sm mt-1">
              {isEditing ? 'Edite as informações do item' : 'Adicione um novo item à lista'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
              Nome do Item *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Ex: Leite, Pão, Sabonete..."
              maxLength={100}
            />
          </div>

          <div>
            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
              Quantidade *
            </label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleInputChange}
              min="1"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="1"
            />
          </div>

          <div>
            <label htmlFor="brand" className="block text-sm font-medium text-gray-700 mb-2">
              Marca (opcional)
            </label>
            <input
              type="text"
              id="brand"
              name="brand"
              value={formData.brand}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Ex: Nestlé, Coca-Cola..."
              maxLength={50}
            />
          </div>

          <div>
            <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-2">
              Data de Validade (opcional)
            </label>
            <input
              type="date"
              id="expiryDate"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleInputChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
          </div>

          <div>
            <label htmlFor="characteristics" className="block text-sm font-medium text-gray-700 mb-2">
              Características (opcional)
            </label>
            <textarea
              id="characteristics"
              name="characteristics"
              value={formData.characteristics}
              onChange={handleInputChange}
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
              placeholder="Ex: Sem lactose, Integral, 1L..."
              maxLength={200}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <div className="flex space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-gradient-to-r from-orange-500 to-teal-500 text-white rounded-lg hover:from-orange-600 hover:to-teal-600 transition-all flex items-center justify-center"
            >
              {isEditing ? (
                <>
                  <Edit3 className="w-5 h-5 mr-2" />
                  Salvar
                </>
              ) : (
                <>
                  <Plus className="w-5 h-5 mr-2" />
                  Adicionar
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddItemForm;