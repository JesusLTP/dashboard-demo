export default function Sidebar() {
  return (
    <aside className="w-16 bg-white border-r flex flex-col items-center py-4 gap-6">
      <div className="w-8 h-8 bg-blue-500 rounded-full" />
      <nav className="flex flex-col gap-4 text-gray-400 text-sm">
        <span>Inicio</span>
        <span>Estadísticas</span>
        <span>Archivos</span>
        <span>Configuración</span>
      </nav>
    </aside>
  );
}
