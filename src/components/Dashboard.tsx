import React, { useState } from 'react';
import { Plus, Search, Calendar, Package, CheckCircle, Circle } from 'lucide-react';
import { useShoppingList } from '../contexts/ShoppingListContext';
import { ShoppingList } from '../types';
import CreateListModal from './CreateListModal';
import ListDetailsModal from './ListDetailsModal';

const Dashboard: React.FC = () => {
  const { lists, deleteList } = useShoppingList();
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedList, setSelectedList] = useState<ShoppingList | null>(null);

  const filteredLists = lists.filter(list =>
    list.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getListStats = (list: ShoppingList) => {
    const totalItems = list.items.length;
    const completedItems = list.items.filter(item => item.isPurchased).length;
    return { totalItems, completedItems };
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Minhas Listas</h1>
          <p className="text-gray-600 mt-1">Gerencie suas listas de compras</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-500 to-teal-500 text-white rounded-lg hover:from-orange-600 hover:to-teal-600 transition-all shadow-sm"
        >
          <Plus className="w-5 h-5 mr-2" />
          Nova Lista
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Buscar listas..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10 pr-4 py-3 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Package className="w-6 h-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total de Listas</p>
              <p className="text-2xl font-bold text-gray-900">{lists.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-teal-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-teal-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Listas Concluídas</p>
              <p className="text-2xl font-bold text-gray-900">
                {lists.filter(list => list.items.length > 0 && list.items.every(item => item.isPurchased)).length} de {lists.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Circle className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Itens Pendentes</p>
              <p className="text-2xl font-bold text-gray-900">
                {lists.reduce((acc, list) => acc + list.items.filter(item => !item.isPurchased).length, 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Lists Grid */}
      {filteredLists.length === 0 ? (
        <div className="text-center py-12">
          <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            {searchTerm ? 'Nenhuma lista encontrada' : 'Nenhuma lista criada ainda'}
          </h3>
          <p className="text-gray-600 mb-6">
            {searchTerm ? 'Tente buscar por outro termo' : 'Crie sua primeira lista de compras'}
          </p>
          {!searchTerm && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-orange-500 to-teal-500 text-white rounded-lg hover:from-orange-600 hover:to-teal-600 transition-all"
            >
              <Plus className="w-5 h-5 mr-2" />
              Criar Lista
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLists.map((list) => {
            const { totalItems, completedItems } = getListStats(list);
            const progress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

            return (
              <div
                key={list.id}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => setSelectedList(list)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">{list.name}</h3>
                    {list.description && (
                      <p className="text-sm text-gray-600">{list.description}</p>
                    )}
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(list.createdAt)}</span>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
                    <span>Progresso</span>
                    <span>{completedItems}/{totalItems} itens</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-orange-500 to-teal-500 h-2 rounded-full transition-all"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <span className="text-gray-600">
                      {totalItems} {totalItems === 1 ? 'item' : 'itens'}
                    </span>
                    {progress === 100 && totalItems > 0 && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                        Concluída
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modals */}
      {showCreateModal && (
        <CreateListModal
          onClose={() => setShowCreateModal(false)}
          onCreated={() => setShowCreateModal(false)}
        />
      )}

      {selectedList && (
        <ListDetailsModal
          list={selectedList}
          onClose={() => setSelectedList(null)}
          onDeleted={() => setSelectedList(null)}
        />
      )}
    </div>
  );
};

export default Dashboard;