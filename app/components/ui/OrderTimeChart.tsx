
"use client";

import {
  PieChart,
  Pie,
  Sector,
  Cell,
  Tooltip,
  ResponsiveContainer,
  TooltipContentProps,
  PieSectorDataItem,
} from "recharts";

type OrderData = {
  name: string;
  value: number;
  time: string;
  orders: string;
  color: string;
};

const data = [
  {
    name: "Afternoon",
    value: 40,
    time: "1pm - 4pm",
    orders: "1.890",
    color: "#5B6AD8",
  },
  {
    name: "Evening",
    value: 32,
    time: "5pm - 9pm",
    orders: "1.512",
    color: "#8794EF",
  },
  {
    name: "Morning",
    value: 28,
    time: "8am - 12pm",
    orders: "1.323",
    color: "#C5CBFF",
  },
];

// Custom tooltip
const CustomTooltip = ({ active, payload }:
    TooltipContentProps) => {

  if (active && payload?.length) {
    const item = payload[0].payload as OrderData;

    return (
      <div className="bg-[#36365F] text-white px-5
      py-4 rounded-xl shadow-lg min-w-50 after:content-['']
        after:absolute after:left-1/3 after:-translate-x-1/3
        after:-bottom-3 after:border-l-12
        after:border-r-12 after:border-t-14
        after:border-l-transparent after:border-r-transparent
        after:border-t-[#36365F]">
        <p className="font-medium text-lg">
          {item.name}
        </p>

        <p className="text-gray-300 mt-1">
          {item.time}
        </p>

        <p className="text-2xl font-semibold mt-5">
          {item.orders} orders
        </p>
      </div>
    );
  }

  return null;
};

const renderActiveShape = (props: PieSectorDataItem) => {
  const {
    cx,
    cy,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
  } = props;

  return (
    <>
      {/* Translucent extension */}
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 10}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        fillOpacity={0.22}
      />

      {/* Main active segment */}
      <Sector
        {...props}
      />
    </>
  );
};

const OrderTimeChart = () => {
  return (
    <div className="w-full min-w-0">

      {/* Doughnut Chart */}
      <div className="w-full h-75">

        <ResponsiveContainer width="100%" height="100%">
          <PieChart>

            <Tooltip
            content={CustomTooltip}/>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="58%"
              outerRadius="85%"
              paddingAngle={0}
              startAngle={90}
              endAngle={-270}
              stroke="none"
              activeShape={renderActiveShape}
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                />
              ))}
            </Pie>
            
          </PieChart>
        </ResponsiveContainer>

      </div>

      {/* Custom Legend */}
      <div className="grid grid-cols-3 gap-3 justify-items-center mt-5">

        {data.map((item) => (
          <div key={item.name}>

            <div className="flex items-center gap-2
            lg:gap-1 xl:gap-2">
              <span
                className="w-3.5 h-3.5 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />

              <span className="text-sm text-gray-600
              dark:text-white">
                {item.name}
              </span>
            </div>

            <p className="text-sm text-gray-600 mt-3 ml-5
            dark:text-white">
              {item.value}%
            </p>

          </div>
        ))}

      </div>

    </div>
  );
};

export default OrderTimeChart;
