import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import StatCard from "../components/cards/StatCard";
import BarChart from "../components/charts/BarChart";
import RadialChart from "../components/charts/RadialChart";
import DashboardLayout from "../components/layout/DashboardLayout";
import Searchbar from "../components/layout/Searchbar";

import {
  Users,
  Eye,
  Megaphone,
  Flame
} from "lucide-react";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <Sidebar />

      <main className="flex-1">
        <Searchbar />
        <section className="p-8">
          <Topbar />

          <div className="grid grid-cols-4 gap-6 mb-6">
            <StatCard
              icon={<Users className="w-5 h-5 text-blue-600" />}
              iconBg="bg-blue-100"
              value="21.2k"
              label="Seguidores"
              delta={112}
            />
            <StatCard
              icon={<Eye className="w-5 h-5 text-purple-600" />}
              iconBg="bg-purple-100"
              value="1.6k"
              label="Impresiones"
              delta={112}
            />
            <StatCard
              icon={<Megaphone className="w-5 h-5 text-green-600" />}
              iconBg="bg-green-100"
              value="826"
              label="Alcance"
              delta={-24}
            />
            <StatCard
              icon={<Flame className="w-5 h-5 text-orange-600" />}
              iconBg="bg-orange-100"
              value="18.2%"
              label="Interacción"
              delta={112}
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <RadialChart />
            <BarChart />
          </div>
        </section>
      </main>
    </DashboardLayout>
  );
}
