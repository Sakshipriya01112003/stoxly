import React, { useState } from 'react'
import { MenuIcon, XIcon } from '@heroicons/react/outline'
import { Link } from 'react-router-dom'

const Menu = () => {
  const [open, setOpen] = useState(false);
  const [selectedMenu, setSelectedMenu] = useState(0);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

   const handleMenuClick = (index) => {
       setSelectedMenu(index);
   }

   const handleProfileClick = (index) => {
       setIsProfileDropdownOpen(!isProfileDropdownOpen)
   } 

    return (
    <div className="flex items-center justify-end w-full px-4">

      <ul className="hidden md:flex gap-6 ">
       <li> <img src="logo.png" alt="" className="w-20 h-auto" /></li>
        <li className='p-3'><Link to="/" onClick={() => handleMenuClick(0)}><p>Dashboard</p></Link></li>
        <li className='p-3'><Link to="/orders" onClick={() => handleMenuClick(1)}><p>Orders</p></Link></li>
        <li className='p-3'><Link to="/holdings" onClick={() => handleMenuClick(2)}><p>Holdings</p></Link></li>
        <li className='p-3'><Link to="/positions" onClick={() => handleMenuClick(3)}><p>Positions</p></Link></li>
        <li className='p-3' ><Link to="/funds" onClick={() => handleMenuClick(4)}><p>Funds</p></Link></li>
        <li className='p-3' ><Link to="/apps" onClick={() => handleMenuClick(5)}><p>Apps</p></Link></li>
      </ul>


      <button
        className="md:hidden p-2 focus:outline-none"
        onClick={() => setOpen(!open)}
      >
        {open
          ? <XMarkIcon className="h-6 w-6" />
          : <MenuIcon className="h-6 w-6" />
        }
      </button>

      
      {open && (
        <ul className="flex flex-col md:hidden absolute top-full right-0 bg-white shadow-md px-4 py-2 space-y-2">
          <li><p>Dashboard</p></li>
          <li><p>Orders</p></li>
          <li><p>Holdings</p></li>
          <li><p>Positions</p></li>
          <li><p>Funds</p></li>
          <li><p>Apps</p></li>
        </ul>
      )}

   
      <div className="flex items-center gap-2 pl-4 " onClick={handleProfileClick}>
        <div className="w-8 h-8 rounded-full bg-pink-200 flex items-center justify-center text-sm font-bold">
          SP
        </div>
        <p className="text-gray-600">USERID</p>
      </div>

    </div>
  )
}

export default Menu
