import { FaArrowUpLong } from "react-icons/fa6"
import RevenueChart from "./RevenueChart"

const Revenue = () => {
  return (
    <section className="w-full min-w-0 h-full lg:pb-6
    lg:pr-6 lg:border-b-[0.5px] border-[#C8CBD9]
    dark:border-gray-500">
      <div className="flex items-center justify-between
      mb-7">
        <div>
          <h3 className="dark:text-white">
            Revenue
          </h3>
          <h2 className="text-2xl dark:text-white my-3.5">
            IDR 7.852.000
          </h2>
          <p className="text-gray-500 text-xs
          dark:text-gray-300 flex items-center gap-1">
            <span className="text-green-600 font-semibold
            flex items-center gap-1">
              <FaArrowUpLong />
              2.1%
            </span>
            vs last week
          </p>
        </div>
        <button className="text-sm text-[#5A6ACF] rounded-[5px]
        py-2 px-3 border border-[#DDE4F0] bg-[#FBFCFE]
        shadow shadow-[#4048520D] mb-auto
        dark:bg-gray-800 dark:border-none">
           View Report
        </button>
      </div>
      <RevenueChart />
    </section>
  )
}

export default Revenue