export default function Topbar() {
  return (
    <div className="flex justify-between items-center mb-6">
      <h1 className="text-2xl font-semibold">Resumen de Analíticas</h1>
      <select className="border rounded px-3 py-1 text-sm">
        <option>Últimos 30 días</option>
        <option>Últimos 7 días</option>
      </select>
    </div>
  );
}
