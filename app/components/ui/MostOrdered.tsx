import Image from "next/image"
import saladBowl from '@/public/4b915af1cbf1e56090048f1229aed15fcc058c11.png';
import noodles from '@/public/bf6d7ad90d30941156dee3813984eb03122742e3.png';
import fruits from '@/public/048438b9e88f0f07e2c9b0ec972d1a49c08402d1.png';
import chickenWings from '@/public/761c790f83430fe410d48c70fdf82c6f3b397a32.png';

const MostOrdered = () => {
  return (
    <section className="w-full h-full min-w-0 md:pl-6
    lg:pt-6 xl:pr-6 xl:border-r-[0.5px] border-[#C8CBD9]
    dark:border-gray-500">
      <div className="mb-10">
        <h3 className="dark:text-white mb-3.5">
          Most Ordered Food
        </h3>
        <p className="text-sm md:text-base mb-5
         text-gray-400">
         Adipiscing elit, sed do eiusmod tempor
        </p>
      </div>
      <div className='flex-col flex w-full'>
        <div className='flex items-center justify-between
        pb-4 w-full'>
          <div className='flex items-center gap-4'>
            <div className='w-7 h-7 rounded-full
            overflow-hidden'>
              <Image
              src={saladBowl}
              alt="Fresh Salad Bowl"
              className="w-full h-full object-cover"
              width={28}
              height={28}
              />
            </div>
            <h3 className='dark:text-white
            text-[#273240] text-sm'>
              Fresh Salad Bowl
            </h3>
          </div>
          <span className='text-gray-400 text-sm'>
            IDR 45.000
          </span>
        </div>
        <div className='flex items-center justify-between
        py-4 border-y-[0.5px] border-[#C8CBD9] w-full
        dark:border-gray-500'>
          <div className='flex items-center gap-4'>
            <div className='w-7 h-7 rounded-full
            overflow-hidden'>
              <Image
              src={noodles}
              alt="Fresh Salad Bowl"
              className="w-full h-full object-cover"
              width={28}
              height={28}
              />
            </div>
            <h3 className='dark:text-white
            text-[#273240] text-sm'>
              Chicken Noodles
            </h3>
          </div>
          <span className='text-gray-400 text-sm'>
            IDR 75.000
          </span>
        </div>
        <div className='flex items-center justify-between
        py-4 border-b-[0.5px] border-[#C8CBD9] w-full
        dark:border-gray-500'>
          <div className='flex items-center gap-4'>
            <div className='w-7 h-7 rounded-full
            overflow-hidden'>
              <Image
              src={fruits}
              alt="Fresh Salad Bowl"
              className="w-full h-full object-cover"
              width={28}
              height={28}
              />
            </div>
            <h3 className='dark:text-white
            text-[#273240] text-sm'>
              Smoothie Fruits
            </h3>
          </div>
          <span className='text-gray-400 text-sm'>
            IDR 45.000
          </span>
        </div>
        <div className='flex items-center justify-between
        py-4 w-full'>
          <div className='flex items-center gap-4'>
            <div className='w-7 h-7 rounded-full
            overflow-hidden'>
              <Image
              src={chickenWings}
              alt="Fresh Salad Bowl"
              className="w-full h-full object-cover"
              width={28}
              height={28}
              />
            </div>
            <h3 className='dark:text-white
            text-[#273240] text-sm'>
             Hot Chicken Wings
            </h3>
          </div>
          <span className='text-gray-400 text-sm'>
            IDR 45.000
          </span>
        </div>
      </div>
    </section>
  )
}

export default MostOrdered