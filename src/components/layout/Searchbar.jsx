import { Bell, Search } from "lucide-react";

export default function Searchbar() {
  return (
    <header className="bg-white border-b px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-6">
        <img src="/logo_ltp.png" alt="Logo" className="w-auto h-8" />

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar "
            className="pl-9 pr-4 py-2 w-72 rounded-lg text-md 
                       focus:outline-none focus:ring-2 focus:ring-gray-300"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 rounded-md hover:bg-gray-100">
          <Bell className="w-5 h-5 text-gray-500" />
        </button>
        <img src="/user-demo-image.png" alt="User Avatar" className="w-8 h-8 rounded-full" />
      </div>
    </header>
  );
}
