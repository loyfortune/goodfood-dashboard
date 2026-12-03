import React from 'react'
import Revenue from '../ui/Revenue'
import OrderTime from '../ui/OrderTime'
import Rating from '../ui/Rating'
import MostOrdered from '../ui/MostOrdered'
import Order from '../ui/Order'

const MainDashboard = () => {
  return (
    <main className='w-full px-6 pt-6 pb-2 border-t-[0.5px]
    border-[#C8CBD9] dark:border-gray-500'>
      <h1 className='text-lg text-[#1F384C] w-full
      mb-10 dark:text-gray-50'>Dashboard</h1>
      <>
       <section className='w-full grid grid-cols-1
       lg:grid-cols-[2fr_1fr] gap-10 lg:gap-0'>
        <Revenue />
        <OrderTime />
       </section>

       <section className='w-full grid grid-cols-1
       md:grid-cols-2 xl:grid-cols-3 gap-10 md:gap-0
        mt-7 lg:mt-0'>
          <Rating />
          <MostOrdered />
          <Order />
       </section>
      </>
    </main>
  )
}

export default MainDashboard