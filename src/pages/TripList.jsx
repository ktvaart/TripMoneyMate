import { useState } from 'react';
import {
  Plus,
  MapPin,
  Calendar,
  Users,
  Trash2,
  Plane,
} from 'lucide-react';
import { format } from 'date-fns';
import { ko } from 'date-fns/locale';
import Modal from '../components/Modal';
import EmptyState from '../components/EmptyState';
import { generateId, formatCurrency } from '../utils/constants';

export default function TripList({
  trips,
  onAddTrip,
  onDeleteTrip,
  onSelectTrip,
}) {
  const [showModal, setShowModal] = useState(false);
  const [tripName, setTripName] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [participantsInput, setParticipantsInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!tripName.trim() || !participantsInput.trim()) return;

    const participants = participantsInput
      .split(',')
      .map((p) => p.trim())
      .filter((p) => p.length > 0);

    if (participants.length < 2) {
      alert('참가자를 2명 이상 입력해주세요.');
      return;
    }

    onAddTrip({
      id: generateId(),
      name: tripName.trim(),
      startDate,
      endDate,
      participants,
      expenses: [],
      settlements: [],
      createdAt: new Date().toISOString(),
    });

    setTripName('');
    setStartDate('');
    setEndDate('');
    setParticipantsInput('');
    setShowModal(false);
  };

  const getTripTotal = (trip) => {
    return trip.expenses.reduce((sum, e) => sum + e.amount, 0);
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Plane size={20} className="text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">TripMoneyMate</h1>
          </div>
          <p className="text-gray-500">
            여행 경비를 쉽고 빠르게 정산하세요
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all font-medium"
        >
          <Plus size={18} />
          새 여행 만들기
        </button>
      </div>

      {/* Trip List */}
      {trips.length === 0 ? (
        <EmptyState
          icon={MapPin}
          title="아직 여행이 없어요"
          description="새로운 여행을 만들고 친구들과 함께 경비를 관리해보세요!"
          action={
            <button
              onClick={() => setShowModal(true)}
              className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all font-medium"
            >
              첫 여행 만들기
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trips.map((trip) => (
            <div
              key={trip.id}
              onClick={() => onSelectTrip(trip.id)}
              className="group bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-white/40 shadow-sm hover:shadow-xl hover:scale-[1.03] cursor-pointer transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">
                  {trip.name}
                </h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (confirm(`'${trip.name}' 여행을 삭제하시겠습니까?`)) {
                      onDeleteTrip(trip.id);
                    }
                  }}
                  className="p-2 rounded-full text-gray-300 hover:text-red-500 hover:bg-red-50 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {(trip.startDate || trip.endDate) && (
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                  <Calendar size={14} />
                  <span>
                    {trip.startDate &&
                      format(new Date(trip.startDate), 'M월 d일', {
                        locale: ko,
                      })}
                    {trip.startDate && trip.endDate && ' ~ '}
                    {trip.endDate &&
                      format(new Date(trip.endDate), 'M월 d일', {
                        locale: ko,
                      })}
                  </span>
                </div>
              )}

              <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                <Users size={14} />
                <span>{trip.participants.join(', ')}</span>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">총 지출</span>
                  <span className="text-lg font-bold text-gray-900">
                    {formatCurrency(getTripTotal(trip))}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-sm text-gray-400">경비 건수</span>
                  <span className="text-sm font-medium text-gray-600">
                    {trip.expenses.length}건
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create Trip Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="새 여행 만들기"
      >
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              여행 이름
            </label>
            <input
              type="text"
              value={tripName}
              onChange={(e) => setTripName(e.target.value)}
              placeholder="예: 제주도 여행"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/80 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                시작일
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/80 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-gray-900"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                종료일
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/80 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-gray-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              참가자
            </label>
            <input
              type="text"
              value={participantsInput}
              onChange={(e) => setParticipantsInput(e.target.value)}
              placeholder="이름을 쉼표로 구분 (예: 민수, 영희, 철수)"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/80 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-gray-900 placeholder-gray-400"
              required
            />
            <p className="text-xs text-gray-400 mt-1.5">
              쉼표(,)로 구분하여 입력해주세요
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            여행 만들기
          </button>
        </form>
      </Modal>
    </div>
  );
}
