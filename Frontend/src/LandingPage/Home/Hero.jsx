import React from 'react'
import logo from '../../media/homeHero.png'

const Hero = () => {
  return (
    <div className="container mx-auto px-4">
      <div className="flex justify-center items-center py-8">
        <img src={logo} alt="log" />
      </div>
      <div className="flex flex-col justify-between items-center gap-4 md:gap-5 px-4 md:px-0">
        <h1 className="text-gray-500 font-semibold text-3xl sm:text-4xl md:text-5xl text-center">
          Invest in everything
        </h1>
        <p className="text-center text-lg sm:text-xl opacity-75">
          Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.
        </p>
        <button className="text-white font-semibold bg-blue-600 text-base sm:text-lg hover:bg-gray-600 rounded-lg px-4 sm:px-5 py-2.5 sm:py-3">
          Sign up for free
        </button>
      </div>
    </div>
  );
};


export default Hero
