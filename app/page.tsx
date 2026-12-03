import React from 'react'
import Sidebar from './components/layout/Sidebar'
import Navbar from './components/layout/Navbar'
import MainDashboard from './components/layout/MainDashboard'

const page = () => {
  return (
    <div className="bg-white py-4 min-h-screen
    overflow-x-hidden dark:bg-gray-900">
      <Sidebar/>
      <div className="lg:ml-60">
          <Navbar/>
          <MainDashboard/>
      </div>
    </div>
  )
}

export default page