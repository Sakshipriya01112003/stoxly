import React from 'react'
import Menu from './Menu'

const Topbar = () => {
  return (
    <div className="flex justify-between items-center border-b-2 border-gray-300 px-6 py-3">
      <div className="flex gap-10">
        <div className="flex gap-2">
          <p>NIFTY50</p>
          <p className="text-red-500">100.2</p>
        </div>
        <div className="flex gap-2">
          <p>SENSEX</p>
          <p className="text-red-500">100.2</p>
        </div>
      </div>
      <Menu />
    </div>
  )
}

export default Topbar
