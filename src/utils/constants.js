export const CATEGORIES = [
  { id: 'food', label: '식비', icon: 'UtensilsCrossed', color: 'bg-orange-100 text-orange-600' },
  { id: 'accommodation', label: '숙박', icon: 'Hotel', color: 'bg-blue-100 text-blue-600' },
  { id: 'transport', label: '교통', icon: 'Car', color: 'bg-green-100 text-green-600' },
  { id: 'shopping', label: '쇼핑', icon: 'ShoppingBag', color: 'bg-pink-100 text-pink-600' },
  { id: 'activity', label: '액티비티', icon: 'Compass', color: 'bg-purple-100 text-purple-600' },
  { id: 'other', label: '기타', icon: 'MoreHorizontal', color: 'bg-gray-100 text-gray-600' },
];

export const getCategoryById = (id) =>
  CATEGORIES.find((c) => c.id === id) || CATEGORIES[5];

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW',
  }).format(amount);
};

export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};
