export default function RadialChart() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm flex flex-col items-center">
      <div className="bg-white rounded-xl p-5 shadow-sm flex flex-col h-full">
      <h3 className="font-semibold mb-3 text-center">
        Obtén más “Me gusta”
      </h3>

      {/* Radial container */}
      <div className="flex-1 flex items-center justify-center">
        <div className="relative w-full h-full max-w-[220px] max-h-[220px] aspect-square rounded-full border-8 border-red-500 flex items-center justify-center">
          <span className="text-2xl font-bold">29.2k</span>
        </div>
      </div>

      <p className="text-sm text-black font-semibold mt-3 text-center">
        Estás en el 77% de 36,000 “Me gusta”
      </p>
    </div>
    </div>
  );
}
