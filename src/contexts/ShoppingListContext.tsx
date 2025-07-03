import React, { createContext, useContext, useState, useEffect } from 'react';
import { ShoppingList, ShoppingItem, ConsumptionData } from '../types';
import { useAuth } from './AuthContext';

interface ShoppingListContextType {
  lists: ShoppingList[];
  createList: (name: string, description?: string) => ShoppingList;
  updateList: (listId: string, updates: Partial<ShoppingList>) => void;
  deleteList: (listId: string) => void;
  addItemToList: (listId: string, item: Omit<ShoppingItem, 'id' | 'isPurchased'>) => void;
  updateItem: (listId: string, itemId: string, updates: Partial<ShoppingItem>) => void;
  deleteItem: (listId: string, itemId: string) => void;
  toggleItemPurchased: (listId: string, itemId: string) => void;
  getConsumptionData: () => ConsumptionData[];
  isLoading: boolean;
}

const ShoppingListContext = createContext<ShoppingListContextType | undefined>(undefined);

export const useShoppingList = () => {
  const context = useContext(ShoppingListContext);
  if (context === undefined) {
    throw new Error('useShoppingList must be used within a ShoppingListProvider');
  }
  return context;
};

export const ShoppingListProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lists, setLists] = useState<ShoppingList[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      loadUserLists();
    } else {
      setLists([]);
    }
    setIsLoading(false);
  }, [user]);

  const loadUserLists = () => {
    if (!user) return;
    const userLists = JSON.parse(localStorage.getItem(`lists_${user.id}`) || '[]');
    setLists(userLists);
  };

  const saveLists = (newLists: ShoppingList[]) => {
    if (!user) return;
    localStorage.setItem(`lists_${user.id}`, JSON.stringify(newLists));
    setLists(newLists);
  };

  const createList = (name: string, description?: string): ShoppingList => {
    const newList: ShoppingList = {
      id: Date.now().toString(),
      name,
      description,
      items: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isCompleted: false
    };
    
    const newLists = [...lists, newList];
    saveLists(newLists);
    return newList;
  };

  const updateList = (listId: string, updates: Partial<ShoppingList>) => {
    const newLists = lists.map(list =>
      list.id === listId
        ? { ...list, ...updates, updatedAt: new Date().toISOString() }
        : list
    );
    saveLists(newLists);
  };

  const deleteList = (listId: string) => {
    const newLists = lists.filter(list => list.id !== listId);
    saveLists(newLists);
  };

  const addItemToList = (listId: string, item: Omit<ShoppingItem, 'id' | 'isPurchased'>) => {
    const newItem: ShoppingItem = {
      ...item,
      id: Date.now().toString(),
      isPurchased: false
    };

    const newLists = lists.map(list =>
      list.id === listId
        ? {
            ...list,
            items: [...list.items, newItem],
            updatedAt: new Date().toISOString()
          }
        : list
    );
    saveLists(newLists);
  };

  const updateItem = (listId: string, itemId: string, updates: Partial<ShoppingItem>) => {
    const newLists = lists.map(list =>
      list.id === listId
        ? {
            ...list,
            items: list.items.map(item =>
              item.id === itemId ? { ...item, ...updates } : item
            ),
            updatedAt: new Date().toISOString()
          }
        : list
    );
    saveLists(newLists);
  };

  const deleteItem = (listId: string, itemId: string) => {
    const newLists = lists.map(list =>
      list.id === listId
        ? {
            ...list,
            items: list.items.filter(item => item.id !== itemId),
            updatedAt: new Date().toISOString()
          }
        : list
    );
    saveLists(newLists);
  };

  const toggleItemPurchased = (listId: string, itemId: string) => {
    const newLists = lists.map(list =>
      list.id === listId
        ? {
            ...list,
            items: list.items.map(item =>
              item.id === itemId
                ? {
                    ...item,
                    isPurchased: !item.isPurchased,
                    purchaseDate: !item.isPurchased ? new Date().toISOString() : undefined
                  }
                : item
            ),
            updatedAt: new Date().toISOString()
          }
        : list
    );
    saveLists(newLists);
  };

  const getConsumptionData = (): ConsumptionData[] => {
    const itemStats: { [key: string]: any } = {};
    
    lists.forEach(list => {
      list.items.forEach(item => {
        if (item.isPurchased) {
          const key = item.name.toLowerCase();
          if (!itemStats[key]) {
            itemStats[key] = {
              itemName: item.name,
              purchases: [],
              quantities: []
            };
          }
          itemStats[key].purchases.push(item.purchaseDate);
          itemStats[key].quantities.push(item.quantity);
        }
      });
    });

    return Object.values(itemStats).map((stat: any) => {
      const frequency = stat.purchases.length;
      const averageQuantity = stat.quantities.reduce((a: number, b: number) => a + b, 0) / stat.quantities.length;
      
      // Simple prediction logic
      const daysBetweenPurchases = frequency > 1 ? 30 : 60; // Assume monthly or bi-monthly
      const nextPurchaseDate = new Date();
      nextPurchaseDate.setDate(nextPurchaseDate.getDate() + daysBetweenPurchases);
      
      return {
        itemName: stat.itemName,
        frequency,
        averageQuantity: Math.round(averageQuantity),
        lastPurchase: stat.purchases[stat.purchases.length - 1],
        predictions: {
          nextPurchaseDate: nextPurchaseDate.toISOString().split('T')[0],
          estimatedQuantity: Math.round(averageQuantity)
        }
      };
    });
  };

  return (
    <ShoppingListContext.Provider
      value={{
        lists,
        createList,
        updateList,
        deleteList,
        addItemToList,
        updateItem,
        deleteItem,
        toggleItemPurchased,
        getConsumptionData,
        isLoading
      }}
    >
      {children}
    </ShoppingListContext.Provider>
  );
};