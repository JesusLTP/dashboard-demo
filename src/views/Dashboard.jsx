import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import StatCard from "../components/cards/StatCard";
import BarChart from "../components/charts/BarChart";
import RadialChart from "../components/charts/RadialChart";
import DashboardLayout from "../components/layout/DashboardLayout";

export default function Dashboard() {
  return (
    <DashboardLayout>
      <Sidebar />

      <main className="flex-1 p-8">
        <Topbar />

        <div className="grid grid-cols-4 gap-6 mb-6">
          <StatCard icon="👥" value="21.2k" label="Seguidores" delta={112} />
          <StatCard icon="👁️" value="1.6k" label="Impresiones" delta={112} />
          <StatCard icon="📣" value="826" label="Alcance" delta={-24} />
          <StatCard icon="🔥" value="18.2%" label="Interacción" delta={112} />
        </div>

        <div className="grid grid-cols-2 gap-6">
          <RadialChart />
          <BarChart />
        </div>
      </main>
    </DashboardLayout>
  );
}
