import { Wallet, Users, TrendingUp, Receipt } from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import StatCard from '../components/StatCard';
import EmptyState from '../components/EmptyState';
import {
  getSpendingByPerson,
  getSpendingByCategory,
} from '../utils/settlement';
import { getCategoryById, formatCurrency } from '../utils/constants';

const CHART_COLORS = [
  '#6366f1',
  '#8b5cf6',
  '#a855f7',
  '#ec4899',
  '#f43f5e',
  '#f97316',
];

export default function Dashboard({ trip }) {
  if (trip.expenses.length === 0) {
    return (
      <EmptyState
        icon={TrendingUp}
        title="통계를 볼 데이터가 없어요"
        description="경비를 추가하면 지출 통계를 확인할 수 있어요!"
      />
    );
  }

  const totalExpense = trip.expenses.reduce((sum, e) => sum + e.amount, 0);
  const perPerson = totalExpense / trip.participants.length;
  const byPerson = getSpendingByPerson(trip.expenses, trip.participants);
  const byCategory = getSpendingByCategory(trip.expenses).map((item) => ({
    ...item,
    label: getCategoryById(item.category).label,
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 backdrop-blur-xl rounded-xl p-3 shadow-lg border border-white/40">
          <p className="text-sm font-medium text-gray-900">
            {payload[0].name || payload[0].payload.label || payload[0].payload.name}
          </p>
          <p className="text-sm font-bold text-indigo-600">
            {formatCurrency(payload[0].value)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Wallet}
          label="총 지출"
          value={formatCurrency(totalExpense)}
          color="from-indigo-500 to-purple-500"
        />
        <StatCard
          icon={Users}
          label="1인당 평균"
          value={formatCurrency(Math.round(perPerson))}
          color="from-purple-500 to-pink-500"
        />
        <StatCard
          icon={Receipt}
          label="경비 건수"
          value={`${trip.expenses.length}건`}
          color="from-pink-500 to-rose-500"
        />
        <StatCard
          icon={TrendingUp}
          label="참가자 수"
          value={`${trip.participants.length}명`}
          color="from-orange-500 to-amber-500"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Pie Chart */}
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-white/40 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-6">
            카테고리별 지출
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={byCategory}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={4}
                  dataKey="amount"
                  nameKey="label"
                >
                  {byCategory.map((_, index) => (
                    <Cell
                      key={index}
                      fill={CHART_COLORS[index % CHART_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-3 mt-4 justify-center">
            {byCategory.map((item, index) => (
              <div key={item.category} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{
                    backgroundColor:
                      CHART_COLORS[index % CHART_COLORS.length],
                  }}
                />
                <span className="text-xs text-gray-600">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Person Bar Chart */}
        <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-white/40 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-6">
            사람별 지출
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byPerson} layout="vertical">
                <XAxis
                  type="number"
                  tickFormatter={(v) => `${(v / 10000).toFixed(0)}만`}
                  tick={{ fontSize: 12 }}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={60}
                  tick={{ fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="amount" radius={[0, 8, 8, 0]}>
                  {byPerson.map((_, index) => (
                    <Cell
                      key={index}
                      fill={CHART_COLORS[index % CHART_COLORS.length]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
