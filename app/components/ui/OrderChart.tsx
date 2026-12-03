
"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { day: "01", lastDays: 40, lastWeek: 58 },
  { day: "02", lastDays: 28, lastWeek: 80 },
  { day: "03", lastDays: 65, lastWeek: 38 },
  { day: "04", lastDays: 60, lastWeek: 78 },
  { day: "05", lastDays: 37, lastWeek: 60 },
  { day: "06", lastDays: 92, lastWeek: 68 },
];

const OrderChart = () => {
  return (
    <div className="w-full min-w-0">

      <p className="text-sm md:text-base text-gray-400 mb-4">
        Sales from 1-6 Dec, 2020
      </p>

      {/* Chart */}
      <div className="w-full h-47.5">

        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{
              top: 5,
              right: 0,
              left: 0,
              bottom: 0,
            }}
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
            />

            <Tooltip
              cursor={false}
            />

            {/* Last Week */}
            <Line
              type="linear"
              dataKey="lastWeek"
              stroke="#E1E4EA"
              strokeWidth={3}
              dot={false}
              activeDot={false}
            />

            {/* Last 6 days */}
            <Line
              type="linear"
              dataKey="lastDays"
              stroke="#5B6AD8"
              strokeWidth={3}
              dot={false}
              activeDot={{
                r: 5,
                fill: "#5B6AD8",
              }}
            />

          </LineChart>
        </ResponsiveContainer>

      </div>

      {/* Custom Legend */}
        <div className="flex items-center gap-4 mt-5">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#5B6AD8]" />

          <span className="text-sm text-gray-600">
            Last 6 days
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#D9D9D9]" />

          <span className="text-sm text-gray-600">
            Last Week
          </span>
        </div>

      </div>

    </div>
  );
};

export default OrderChart;