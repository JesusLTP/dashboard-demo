export default function RadialChart() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm flex flex-col items-center">
      <h3 className="font-semibold mb-4">Obtén más “Me gusta”</h3>
      <div className="relative w-40 h-40 rounded-full border-8 border-red-500 flex items-center justify-center">
        <span className="text-2xl font-bold">29.2k</span>
      </div>
      <p className="text-sm text-gray-500 mt-3">
        Estás en el 77% de 36,000 “Me gusta”
      </p>
    </div>
  );
}
