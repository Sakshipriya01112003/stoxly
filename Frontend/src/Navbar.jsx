import React, {useState} from "react";
import { Link } from "react-router-dom";
import logo from "../src/media/logo.svg"


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="w-full flex justify-between items-center p-4 border-b-2 border-b-gray-200 container mx-auto">
        <Link className="w-1/3 lg:w-1/6 mx-2.5" to="/">
          <img src={logo} alt="Logo" />
        </Link>

        <button
          className="md:hidden text-2xl cursor-pointer hover:text-blue-500"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <i className="fa-solid fa-bars"></i>
        </button>

        <ul className="hidden md:flex flex-row gap-6 mx-3.5">
          <li className="hover:text-blue-500"><Link to="/signup">Signup</Link></li>
          <li className="hover:text-blue-500"><Link to="/about">About</Link></li>
          <li className="hover:text-blue-500"><Link to="/products">Products</Link></li>
          <li className="hover:text-blue-500"><Link to="/pricing">Pricing</Link></li>
          <li className="hover:text-blue-500"><Link to="/support">Support</Link></li>
        </ul>
      </nav>

      {isOpen && (
        <div className="md:hidden bg-white border-b-2 border-b-gray-200">
          <ul className="flex flex-col gap-4 p-4">
            <li className="hover:text-blue-500" ><Link to="/signup">Signup</Link></li>
            <li className="hover:text-blue-500" ><Link to="/about">About</Link></li>
            <li className="hover:text-blue-500" ><Link to="/products">Products</Link></li>
            <li className="hover:text-blue-500" ><Link to="/pricing">Pricing</Link></li>
            <li className="hover:text-blue-500" ><Link to="/support">Support</Link></li>
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;