import React from 'react'
import img from '../../media/largestBroker.svg'
import logos from '../../media/pressLogos.png'

const Awards = () => {
  return (
    <div className="container flex flex-col md:flex-row gap-6 justify-center items-center mt-20 mx-auto">
      <div className="ml-0 md:ml-10 w-full md:w-auto">
        <img src={img} alt="left-img" className="w-full h-auto object-contain" />
      </div>
      <div className="text-left mx-5 p-2.5 flex flex-col gap-2.5 w-full md:w-auto">
        <h1 className="font-semibold text-2xl text-center md:text-left">
          Largest stock broker in India
        </h1>
        <p className="whitespace-normal opacity-85 text-center md:text-left">
          2+ million Zerodha clients contribute to over 15% of all retail order <br />
          volumes in India by trading and investing in:
        </p>

        <div className="flex flex-col md:flex-row gap-7 opacity-75 mt-5 mx-5">
          <ul className="list-disc">
            <li>Futures and Options</li>
            <li>Commodity derivatives</li>
            <li>Currency derivatives</li>
          </ul>
          <ul className="list-disc mt-4 md:mt-0">
            <li>Stocks & IPOs</li>
            <li>Direct mutual funds</li>
            <li>Bonds and Govt. Securities</li>
          </ul>
        </div>
        <div className="p-3.5 w-full md:w-auto">
          <img src={logos} alt="" className="w-full h-auto object-contain" />
        </div>
      </div>
    </div>
  );
};


export default Awards
