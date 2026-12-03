import OrderTimeChart from "./OrderTimeChart"

const OrderTime = () => {
  return (
    <section className="w-full h-full min-w-0 lg:pb-6
    lg:pl-6 lg:border-l-[0.5px] lg:border-b-[0.5px]
    border-[#C8CBD9] dark:border-gray-500">
      <div className="flex items-center justify-between
        mb-7">
        <div>
          <h3 className="dark:text-white
          mb-3.5">
            Order Time
          </h3>
          <p className="text-sm md:text-base mb-5
          text-gray-400">
           Sales from 1-12 Dec, 2020
          </p>
        </div>
        <button className="text-sm text-[#5A6ACF] rounded-[5px]
        py-2 px-3 border border-[#DDE4F0] bg-[#FBFCFE]
        shadow shadow-[#4048520D] mb-auto
        dark:bg-gray-800 dark:border-none">
          View Report
        </button>
      </div>
      <OrderTimeChart />
    </section>
  )
}

export default OrderTime