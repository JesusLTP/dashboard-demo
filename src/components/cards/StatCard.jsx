export default function StatCard({ icon, value, label, delta }) {
  const isPositive = delta > 0;

  return (
    <div className="bg-white rounded-xl p-5 shadow-sm">
      <div className="text-3xl">{icon}</div>
      <div className="text-2xl font-bold mt-3">{value}</div>
      <p className="text-gray-500 text-sm">{label}</p>

      <p className={`text-sm mt-2 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
        {isPositive ? '▲' : '▼'} {Math.abs(delta)}%
      </p>
    </div>
  );
}
