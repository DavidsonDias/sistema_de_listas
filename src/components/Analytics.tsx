import React from 'react';
import { TrendingUp, Package, Clock, Calendar } from 'lucide-react';
import { useShoppingList } from '../contexts/ShoppingListContext';

const Analytics: React.FC = () => {
  const { getConsumptionData, lists } = useShoppingList();
  const consumptionData = getConsumptionData();

  const getOverallStats = () => {
    const totalLists = lists.length;
    const totalItems = lists.reduce((acc, list) => acc + list.items.length, 0);
    const purchasedItems = lists.reduce((acc, list) =>
      acc + list.items.filter(item => item.isPurchased).length, 0
    );
    const completedLists = lists.filter(list =>
      list.items.length > 0 && list.items.every(item => item.isPurchased)
    ).length;

    return { totalLists, totalItems, purchasedItems, completedLists };
  };

  const { totalLists, totalItems, purchasedItems, completedLists } = getOverallStats();

  const getTopCategories = () => {
    const categories: { [key: string]: number } = {};

    lists.forEach(list => {
      list.items.forEach(item => {
        if (item.isPurchased) {
          const category = item.name.toLowerCase();
          categories[category] = (categories[category] || 0) + 1;
        }
      });
    });

    return Object.entries(categories)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }));
  };

  const topCategories = getTopCategories();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Análise de Consumo</h1>
        <p className="text-gray-600 mt-1">Insights sobre seus hábitos de compra</p>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Package className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total de Listas</p>
              <p className="text-2xl font-bold text-gray-900">{totalLists}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-orange-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Itens Comprados</p>
              <p className="text-2xl font-bold text-gray-900">{purchasedItems} de {totalItems}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-teal-100 rounded-lg">
              <Calendar className="w-6 h-6 text-teal-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Listas Concluídas</p>
              <p className="text-2xl font-bold text-gray-900">{completedLists}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Clock className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Taxa de Conclusão</p>
              <p className="text-2xl font-bold text-gray-900">
                {totalItems > 0 ? Math.round((purchasedItems / totalItems) * 100) : 0}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Top Categories */}
      {topCategories.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Itens Mais Comprados</h2>
          <div className="space-y-4">
            {topCategories.map((category, index) => (
              <div key={category.name} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-orange-500 to-teal-500 text-white rounded-lg text-sm font-bold">
                    {index + 1}
                  </div>
                  <span className="font-medium text-gray-900 capitalize">{category.name}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-orange-500 to-teal-500 h-2 rounded-full"
                      style={{
                        width: `${Math.min((category.count / Math.max(...topCategories.map(c => c.count))) * 100, 100)}%`
                      }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 font-medium min-w-[3rem] text-right">
                    {category.count}x
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Consumption Predictions */}
      {consumptionData.length > 0 ? (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Previsões de Consumo</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Item</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Frequência</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Qtd. Média</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Última Compra</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Próxima Compra</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-700">Qtd. Estimada</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {consumptionData.map((data) => (
                  <tr key={data.itemName} className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-medium text-gray-900">{data.itemName}</td>
                    <td className="py-3 px-4 text-gray-600">{data.frequency}x</td>
                    <td className="py-3 px-4 text-gray-600">{data.averageQuantity}</td>
                    <td className="py-3 px-4 text-gray-600">
                      {data.lastPurchase ? formatDate(data.lastPurchase) : '-'}
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      {formatDate(data.predictions.nextPurchaseDate)}
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      {data.predictions.estimatedQuantity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-xl p-12 shadow-sm border border-gray-100 text-center">
          <TrendingUp className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Dados Insuficientes</h3>
          <p className="text-gray-600">
            Faça algumas compras para ver suas previsões de consumo aqui.
          </p>
        </div>
      )}

      {/* Recent Activity */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Atividade Recente</h2>
        {lists.length > 0 ? (
          <div className="space-y-3">
            {lists
              .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
              .slice(0, 5)
              .map((list) => (
                <div key={list.id} className="flex items-center justify-between py-2">
                  <div>
                    <p className="font-medium text-gray-900">{list.name}</p>
                    <p className="text-sm text-gray-600">
                      {list.items.length} itens • {list.items.filter(item => item.isPurchased).length} comprados
                    </p>
                  </div>
                  <span className="text-sm text-gray-500">
                    {formatDate(list.updatedAt)}
                  </span>
                </div>
              ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-4">Nenhuma atividade recente</p>
        )}
      </div>
    </div>
  );
};

export default Analytics;