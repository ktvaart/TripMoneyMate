export default function StatCard({
  icon: Icon,
  label,
  value,
  color = 'from-indigo-500 to-purple-500',
}) {
  return (
    <div className="bg-white/60 backdrop-blur-xl rounded-2xl p-6 border border-white/40 shadow-sm">
      <div
        className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4`}
      >
        <Icon size={20} className="text-white" />
      </div>
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <p className="text-2xl font-bold text-gray-900 tracking-tight">
        {value}
      </p>
    </div>
  );
}
