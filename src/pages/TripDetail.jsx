import { useState } from 'react';
import { Plus, Receipt, Users } from 'lucide-react';
import ExpenseCard from '../components/ExpenseCard';
import EmptyState from '../components/EmptyState';
import ExpenseForm from './ExpenseForm';
import { formatCurrency } from '../utils/constants';

export default function TripDetail({ trip, onAddExpense, onDeleteExpense }) {
  const [showForm, setShowForm] = useState(false);

  const totalExpense = trip.expenses.reduce((sum, e) => sum + e.amount, 0);
  const perPerson =
    trip.participants.length > 0 ? totalExpense / trip.participants.length : 0;

  return (
    <div className="animate-fade-in">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
          <p className="text-white/70 text-sm mb-1">총 지출</p>
          <p className="text-2xl md:text-3xl font-bold tracking-tight">
            {formatCurrency(totalExpense)}
          </p>
        </div>
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-white/40 shadow-sm">
          <p className="text-gray-500 text-sm mb-1">1인당 평균</p>
          <p className="text-2xl md:text-3xl font-bold text-gray-900 tracking-tight">
            {formatCurrency(Math.round(perPerson))}
          </p>
        </div>
      </div>

      {/* Participants */}
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        <Users size={16} className="text-gray-400" />
        {trip.participants.map((p) => (
          <span
            key={p}
            className="px-3 py-1.5 bg-white/60 backdrop-blur-sm rounded-full text-sm font-medium text-gray-600 border border-white/40"
          >
            {p}
          </span>
        ))}
      </div>

      {/* Add Expense Button */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-gray-900">
          경비 내역{' '}
          <span className="text-gray-400 font-normal text-base ml-1">
            {trip.expenses.length}건
          </span>
        </h2>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all text-sm font-medium"
        >
          <Plus size={16} />
          경비 추가
        </button>
      </div>

      {/* Expense List */}
      {trip.expenses.length === 0 ? (
        <EmptyState
          icon={Receipt}
          title="아직 경비가 없어요"
          description="경비를 추가하고 누가 얼마를 썼는지 기록해보세요!"
          action={
            <button
              onClick={() => setShowForm(true)}
              className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all font-medium"
            >
              첫 경비 추가하기
            </button>
          }
        />
      ) : (
        <div className="space-y-3">
          {[...trip.expenses].reverse().map((expense) => (
            <ExpenseCard
              key={expense.id}
              expense={expense}
              onDelete={onDeleteExpense}
            />
          ))}
        </div>
      )}

      {/* Expense Form Modal */}
      <ExpenseForm
        isOpen={showForm}
        onClose={() => setShowForm(false)}
        participants={trip.participants}
        onSubmit={(expense) => {
          onAddExpense(expense);
          setShowForm(false);
        }}
      />
    </div>
  );
}
