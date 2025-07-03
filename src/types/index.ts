export interface User {
  id: string;
  name: string;
  email: string;
}

export interface ShoppingItem {
  id: string;
  name: string;
  quantity: number;
  brand?: string;
  characteristics?: string;
  expiryDate?: string;
  isPurchased: boolean;
  purchaseDate?: string;
}

export interface ShoppingList {
  id: string;
  name: string;
  description?: string;
  items: ShoppingItem[];
  createdAt: string;
  updatedAt: string;
  isCompleted: boolean;
}

export interface ConsumptionData {
  itemName: string;
  frequency: number;
  averageQuantity: number;
  lastPurchase?: string;
  predictions: {
    nextPurchaseDate: string;
    estimatedQuantity: number;
  };
}