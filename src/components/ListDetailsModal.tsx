import React, { useState } from 'react';
import { X, Plus, Edit2, Trash2, Check, Calendar, Package2, Tag } from 'lucide-react';
import { useShoppingList } from '../contexts/ShoppingListContext';
import { ShoppingList, ShoppingItem } from '../types';
import AddItemForm from './AddItemForm';

interface ListDetailsModalProps {
  list: ShoppingList;
  onClose: () => void;
  onDeleted: () => void;
}

const ListDetailsModal: React.FC<ListDetailsModalProps> = ({ list, onClose, onDeleted }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingItem, setEditingItem] = useState<ShoppingItem | null>(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  const { updateList, deleteList, toggleItemPurchased, deleteItem } = useShoppingList();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  const handleDeleteList = () => {
    deleteList(list.id);
    onDeleted();
  };

  const getItemsStats = () => {
    const total = list.items.length;
    const completed = list.items.filter(item => item.isPurchased).length;
    const pending = total - completed;
    return { total, completed, pending };
  };

  const { total, completed, pending } = getItemsStats();
  const progress = total > 0 ? (completed / total) * 100 : 0;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900">{list.name}</h2>
            {list.description && (
              <p className="text-gray-600 mt-1">{list.description}</p>
            )}
            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
              <span>Criada em {formatDate(list.createdAt)}</span>
              {list.updatedAt !== list.createdAt && (
                <span>• Atualizada em {formatDate(list.updatedAt)}</span>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              title="Excluir lista"
            >
              <Trash2 className="w-5 h-5" />
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="p-6 bg-gray-50 border-b border-gray-200">
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{total}</div>
              <div className="text-sm text-gray-600">Total</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{completed}</div>
              <div className="text-sm text-gray-600">Comprados</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{pending}</div>
              <div className="text-sm text-gray-600">Pendentes</div>
            </div>
          </div>
          
          {total > 0 && (
            <div>
              <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                <span>Progresso da Lista</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-orange-500 to-teal-500 h-3 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Add Item Button */}
          <div className="p-6 border-b border-gray-200">
            <button
              onClick={() => setShowAddForm(true)}
              className="w-full flex items-center justify-center px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-400 hover:bg-orange-50 transition-colors text-gray-600 hover:text-orange-600"
            >
              <Plus className="w-5 h-5 mr-2" />
              Adicionar Item
            </button>
          </div>

          {/* Items List */}
          <div className="p-6">
            {list.items.length === 0 ? (
              <div className="text-center py-8">
                <Package2 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Lista vazia</h3>
                <p className="text-gray-600">Adicione itens à sua lista de compras</p>
              </div>
            ) : (
              <div className="space-y-3">
                {list.items.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center space-x-4 p-4 border rounded-lg transition-all ${
                      item.isPurchased
                        ? 'bg-green-50 border-green-200'
                        : 'bg-white border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <button
                      onClick={() => toggleItemPurchased(list.id, item.id)}
                      className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                        item.isPurchased
                          ? 'bg-green-500 border-green-500 text-white'
                          : 'border-gray-300 hover:border-green-400'
                      }`}
                    >
                      {item.isPurchased && <Check className="w-4 h-4" />}
                    </button>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start space-x-4">
                        <div className="flex-1">
                          <h4 className={`font-medium ${item.isPurchased ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                            {item.name}
                          </h4>
                          <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                            <span>Qtd: {item.quantity}</span>
                            {item.brand && (
                              <>
                                <span>•</span>
                                <span className="flex items-center">
                                  <Tag className="w-3 h-3 mr-1" />
                                  {item.brand}
                                </span>
                              </>
                            )}
                            {item.expiryDate && (
                              <>
                                <span>•</span>
                                <span className="flex items-center">
                                  <Calendar className="w-3 h-3 mr-1" />
                                  {formatDate(item.expiryDate)}
                                </span>
                              </>
                            )}
                          </div>
                          {item.characteristics && (
                            <p className="text-sm text-gray-600 mt-1">{item.characteristics}</p>
                          )}
                          {item.isPurchased && item.purchaseDate && (
                            <p className="text-xs text-green-600 mt-1">
                              Comprado em {formatDate(item.purchaseDate)}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setEditingItem(item)}
                            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                            title="Editar item"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => deleteItem(list.id, item.id)}
                            className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Excluir item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Add Item Form */}
        {showAddForm && (
          <AddItemForm
            listId={list.id}
            onClose={() => setShowAddForm(false)}
            onAdded={() => setShowAddForm(false)}
          />
        )}

        {/* Edit Item Form */}
        {editingItem && (
          <AddItemForm
            listId={list.id}
            item={editingItem}
            onClose={() => setEditingItem(null)}
            onAdded={() => setEditingItem(null)}
          />
        )}

        {/* Delete Confirmation */}
        {showDeleteConfirm && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-xl p-6 w-full max-w-md">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Excluir Lista</h3>
              <p className="text-gray-600 mb-6">
                Tem certeza que deseja excluir a lista "{list.name}"? Esta ação não pode ser desfeita.
              </p>
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  onClick={handleDeleteList}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                  Excluir
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ListDetailsModal;