import { ArrowRight, Check, Calculator, PartyPopper } from 'lucide-react';
import { calculateSettlement } from '../utils/settlement';
import { formatCurrency } from '../utils/constants';
import EmptyState from '../components/EmptyState';

export default function Settlement({ trip, onToggleSettlement }) {
  const settlements = calculateSettlement(trip.expenses, trip.participants);

  if (trip.expenses.length === 0) {
    return (
      <EmptyState
        icon={Calculator}
        title="정산할 경비가 없어요"
        description="경비를 먼저 추가해주세요!"
      />
    );
  }

  if (settlements.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center animate-fade-in">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-100 to-emerald-100 flex items-center justify-center mb-6">
          <PartyPopper size={32} className="text-green-500" />
        </div>
        <h3 className="text-lg font-semibold text-gray-700 mb-2">
          모든 정산이 완료되었어요!
        </h3>
        <p className="text-gray-400">추가 정산이 필요하지 않습니다.</p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Summary Header */}
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 mb-8 text-white shadow-lg">
        <h2 className="text-lg font-bold mb-1">정산 결과</h2>
        <p className="text-white/70 text-sm">
          최소 거래 횟수로 계산되었습니다
        </p>
        <div className="mt-4 flex items-center gap-8">
          <div>
            <p className="text-white/70 text-xs">총 정산 건수</p>
            <p className="text-2xl font-bold">{settlements.length}건</p>
          </div>
          <div>
            <p className="text-white/70 text-xs">총 정산 금액</p>
            <p className="text-2xl font-bold">
              {formatCurrency(
                settlements.reduce((sum, s) => sum + s.amount, 0),
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Settlement Items */}
      <div className="space-y-3">
        {settlements.map((s, i) => {
          const isCompleted = trip.settlements?.includes(i);
          return (
            <div
              key={i}
              className={`bg-white/60 backdrop-blur-xl rounded-2xl p-5 border border-white/40 shadow-sm transition-all ${
                isCompleted ? 'opacity-60' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-semibold text-gray-900 bg-gray-100 px-3 py-1.5 rounded-full text-sm">
                    {s.from}
                  </span>
                  <ArrowRight size={16} className="text-gray-400" />
                  <span className="font-semibold text-gray-900 bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-full text-sm">
                    {s.to}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-gray-900">
                    {formatCurrency(s.amount)}
                  </span>
                  <button
                    onClick={() => onToggleSettlement(i)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isCompleted
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-100 text-gray-400 hover:bg-green-100 hover:text-green-500'
                    }`}
                  >
                    <Check size={16} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
