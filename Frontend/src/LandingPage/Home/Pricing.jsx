import React from 'react'
import zero from "../../media/pricing0.svg";
import twenty from "../../media/intradayTrades.svg"

const Pricing = () => {
  return (
    <div className="container lg:mx-10 flex flex-col items-center justify-center mt-6 px-2 gap-5 md:flex-row md:mt-10">
     
      <div className="text-left  md:text-left">
        <h1 className='font-semibold text-3xl opacity-75 '>Unbeatable pricing</h1>
        <p>
          We pioneered the concept of discount broking and price <br />
          transparency in India. Flat fees and no hidden charges.
        </p>
        <a href="">
          See Pricing <i className="fa-solid fa-arrow-right"></i>
        </a>
      </div>


      <div className="flex flex-col gap-4 md:flex-row md:gap-2 ">
        <div className="flex items-center ">
          <img src={zero} alt="" className="w-25 h-auto" />
          <p className='text-sm'>Free account opening</p>
        </div>
        <div className="flex items-center ">
          <img src={zero} alt="" className="w-25 h-auto" />
          <p className='text-sm'>Free equity delivery and direct mutual funds</p>
        </div>
        <div className="flex items-center">
          <img src={twenty} alt="" className="w-25 h-auto" />
          <p className='text-sm'>Intraday and F&O</p>
        </div>
      </div>
    </div>
  );
};


export default Pricing
