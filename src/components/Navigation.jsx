import { ArrowLeft, BarChart3, Receipt, Calculator } from 'lucide-react';

export default function Navigation({ currentPage, onNavigate, tripName }) {
  if (currentPage === 'trips') return null;

  const tabs = [
    { id: 'trip-detail', label: '경비', icon: Receipt },
    { id: 'dashboard', label: '통계', icon: BarChart3 },
    { id: 'settlement', label: '정산', icon: Calculator },
  ];

  return (
    <div className="mb-8 animate-fade-in">
      <button
        onClick={() => onNavigate('trips')}
        className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-4 group transition-colors"
      >
        <ArrowLeft
          size={18}
          className="group-hover:-translate-x-1 transition-transform"
        />
        <span className="text-sm font-medium">여행 목록</span>
      </button>
      {tripName && (
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
          {tripName}
        </h1>
      )}
      <div className="flex gap-2 bg-white/40 backdrop-blur-lg rounded-full p-1.5 border border-white/60 shadow-sm w-fit">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentPage === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                isActive
                  ? 'bg-white shadow-md text-indigo-600'
                  : 'text-gray-500 hover:text-gray-700 hover:bg-white/50'
              }`}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
