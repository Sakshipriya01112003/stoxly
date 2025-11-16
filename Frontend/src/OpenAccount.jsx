import React from 'react';

const OpenAccount = () => {
  return (
    <div className="flex justify-center items-center h-full  my-25">
      <div className="text-center flex flex-col gap-5">
        <h1 className="font-semibold text-2xl opacity-85">Open a Zerodha account</h1>
        <p className="opacity-85">
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and F&O trades.
        </p>
        <button className="bg-blue-400 hover:bg-gray-600 p-3 rounded w-1/3 self-center text-xl text-white cursor-pointer">
          Sign up for free
        </button>
      </div>
    </div>
  );
};

export default OpenAccount;
