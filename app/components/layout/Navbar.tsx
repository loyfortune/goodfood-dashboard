'use client'
import  { useState } from 'react'
import { CgSearch } from 'react-icons/cg'
import { IoIosNotifications } from 'react-icons/io'
import { IoChevronDown } from 'react-icons/io5'
import MobileSidebar from './MobileSidebar'
import { MdSpaceDashboard } from 'react-icons/md'

const Navbar = () => {
  const [hidden, setHidden] = useState(true);

  return (
    <>
    <section className='w-full flex flex-col gap-4 sm:flex-row
    sm:items-center md:justify-between pb-4 px-6'>
      <div className='flex items-center gap-4 w-full'>
        <div className='text-gray-400 cursor-pointer
        lg:hidden' onClick={() => setHidden(false)}>
          <MdSpaceDashboard />
         </div>
        <div className='px-4 py-3 flex items-center
        bg-[#F6F6FB] rounded-[5px] text-gray-400
        dark:bg-gray-800 dark:text-gray-300 w-full
        sm:w-[50%] md:w-[60%]'>
          <input type="text"
          className='w-full outline-none text-gray-600
          placeholder:text-gray-400 text-sm
          dark:text-gray-300'
          placeholder='Search'/>
          <CgSearch/>
        </div>
      </div>
      <div className='flex items-center gap-4 ml-auto'>
        <div className='flex items-center gap-4'>
          <div className='p-2 rounded-full bg-[#FFE6CC]
          dark:bg-[#ffc98e]/20'>
            🍔
          </div>
          <span className='flex items-center gap-1.5
          text-[#1F384C] dark:text-white text-nowrap'>
            Delicious Burger
            <IoChevronDown className='text-[#B0C3CC]'/>
          </span>
        </div>
        <div className=' text-[#B0C3CC] relative'>
          <i className='absolute top-0 right-1 w-2 h-2
          rounded-full bg-[#EC5252] border border-white
          dark:border-gray-800 z-10'/>
          <IoIosNotifications className='text-2xl'/>
        </div>
      </div>
    </section>
    <div className='lg:hidden'>
        <MobileSidebar hideSidebar={() => setHidden(true)}
        hidden={hidden}/>
     </div>
   </>
  )
}

export default Navbar