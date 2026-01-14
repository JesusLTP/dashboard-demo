import {
  BarChart as Chart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const data = [
  { name: "Ene", value: 4000 },
  { name: "Feb", value: 3000 },
  { name: "Mar", value: 5000 },
];

export default function BarChart() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm">
      <h3 className="font-semibold mb-4">Crecimiento de seguidores</h3>
      <ResponsiveContainer width="100%" height={250}>
        <Chart data={data}>
          <XAxis dataKey="name" />
          <Tooltip />
          <Bar dataKey="value" radius={[6, 6, 0, 0]} />
        </Chart>
      </ResponsiveContainer>
    </div>
  );
}
