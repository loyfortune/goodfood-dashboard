
"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "01", lastDays: 75, lastWeek: 40 },
  { day: "02", lastDays: 58, lastWeek: 75 },
  { day: "03", lastDays: 67, lastWeek: 32 },
  { day: "04", lastDays: 48, lastWeek: 67 },
  { day: "05", lastDays: 83, lastWeek: 58 },
  { day: "06", lastDays: 92, lastWeek: 40 },
  { day: "07", lastDays: 75, lastWeek: 40 },
  { day: "08", lastDays: 58, lastWeek: 75 },
  { day: "09", lastDays: 67, lastWeek: 32 },
  { day: "10", lastDays: 48, lastWeek: 67 },
  { day: "11", lastDays: 83, lastWeek: 58 },
  { day: "12", lastDays: 92, lastWeek: 40 },
];

const RevenueChart = () => {
  return (
    <div className="w-full min-w-0">

      <p className="text-sm md:text-base text-gray-400 mb-5">
        Sales from 1-12 Dec, 2020
      </p>

      <div className="w-full h-55">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{
              top: 5,
              right: 0,
              left: 0,
              bottom: 0,
            }}
            barGap={6}
            barCategoryGap="35%"
          >
            <CartesianGrid
              vertical={false}
              stroke="var(--chart-grid)"
              strokeDasharray="3 7"
            />

            <XAxis
              dataKey="day"
              axisLine={{ stroke: "var(--chart-grid)" }}
              tickLine={false}
              tick={{
                fill: "#AAB2C0",
                fontSize: 13,
              }}
              dy={8}
            />

            <YAxis
              hide
              domain={[0, 100]}
              ticks={[25, 50, 75, 100]}
            />

            <Tooltip
              cursor={{ fill: "transparent" }}
            />

            <Bar
              dataKey="lastDays"
              fill="#5B6AD8"
              barSize={10}
              radius={[0, 0, 0, 0]}
            />

            <Bar
              dataKey="lastWeek"
              fill="#E5E7EB"
              barSize={10}
              radius={[0, 0, 0, 0]}
            />

          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Custom Legend */}
      <div className="flex items-center gap-8 mt-5">

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#5B6AD8]" />
          <span className="text-sm text-gray-600
          dark:text-white">
            Last 6 days
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#D9D9D9]" />
          <span className="text-sm text-gray-600
          dark:text-white">
            Last Week
          </span>
        </div>

      </div>

    </div>
  );
};

export default RevenueChart;