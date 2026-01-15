import { Home, BarChart2, Folder, Settings } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-16 bg-white border-r flex flex-col items-center py-4 gap-6">
      <nav className="flex flex-col gap-6 text-gray-400">
        <Home className="w-5 h-5 mt-8 hover:text-gray-700 cursor-pointer" />
        <BarChart2 className="w-5 h-5 mt-4 hover:text-gray-700 cursor-pointer" />
        <Folder className="w-5 h-5 mt-4 hover:text-gray-700 cursor-pointer" />
        <Settings className="w-5 h-5 mt-4 hover:text-gray-700 cursor-pointer" />
      </nav>
    </aside>
  );
}
