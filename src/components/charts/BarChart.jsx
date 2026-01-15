import {
  BarChart as Chart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";

const dummyData = [
  { name: "Ene", value: 4000 },
  { name: "Feb", value: 3000 },
  { name: "Mar", value: 5000 },
  { name: "Abr", value: 12000 },
  { name: "May", value: 1000 },
  { name: "Jun", value: 6000 },
];

const demoColors = {
  primary: "#3B82F6",
  muted: "#9CA3AF",
};

export default function BarChart() {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm">
      <h3 className="font-semibold mb-4">Crecimiento de seguidores</h3>
      <ResponsiveContainer width="100%" height={250}>
        <Chart data={dummyData}>
          <XAxis dataKey="name" />
          <Tooltip />
          <Bar dataKey="value" radius={[6, 6, 0, 0]}>
            {dummyData.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={index === 3 ? demoColors.primary : demoColors.muted}
              />
            ))}
          </Bar>
        </Chart>
      </ResponsiveContainer>
    </div>
  );
}
