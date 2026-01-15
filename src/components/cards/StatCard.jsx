export default function StatCard({ icon, iconBg, value, label, delta }) {
  const isPositive = delta >= 0;

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm flex flex-col items-center gap-4">
      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${iconBg}`}>
        {icon}
      </div>

      <p className="text-4xl font-bold">{value}</p>
      <p className="text-sm font-semibold text-gray-500">{label}</p>

      <span
        className={`text-sm font-medium ${isPositive ? "text-green-600" : "text-red-600"
          }`}
      >
        {isPositive ? '▲ ' : '▼ '}
        {delta}
      </span>
    </div>
  );
}
