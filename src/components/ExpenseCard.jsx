import {
  Trash2,
  UtensilsCrossed,
  Hotel,
  Car,
  ShoppingBag,
  Compass,
  MoreHorizontal,
} from 'lucide-react';
import { getCategoryById, formatCurrency } from '../utils/constants';

const iconMap = {
  UtensilsCrossed,
  Hotel,
  Car,
  ShoppingBag,
  Compass,
  MoreHorizontal,
};

export default function ExpenseCard({ expense, onDelete }) {
  const category = getCategoryById(expense.category);
  const Icon = iconMap[category.icon] || MoreHorizontal;

  return (
    <div className="group bg-white/60 backdrop-blur-xl rounded-2xl p-5 border border-white/40 shadow-sm hover:shadow-lg hover:scale-[1.02] transition-all">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${category.color}`}
          >
            <Icon size={20} />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-gray-900">
                {expense.payer}
              </span>
              <span className="text-xs text-gray-400">결제</span>
            </div>
            <p className="text-2xl font-bold text-gray-900 tracking-tight">
              {formatCurrency(expense.amount)}
            </p>
            {expense.memo && (
              <p className="text-sm text-gray-500 mt-1.5 truncate max-w-[200px]">
                {expense.memo}
              </p>
            )}
            <div className="flex flex-wrap gap-1.5 mt-2">
              {expense.beneficiaries.map((b) => (
                <span
                  key={b}
                  className="inline-block text-xs px-2.5 py-1 bg-gray-100/80 text-gray-500 rounded-full"
                >
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
        <button
          onClick={() => onDelete(expense.id)}
          className="p-2 rounded-full text-gray-300 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}
