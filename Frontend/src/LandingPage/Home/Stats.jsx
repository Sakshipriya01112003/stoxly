import React from 'react'
import ecosystem from '../../media/ecosystem.png'


const Stats = () => {
  return (
    <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-5 mt-20 px-4">
      <div className="text-wrap flex flex-col gap-4 md:p-25">
        <h1 className="text-2xl font-semibold opacity-85">Trust with confidence</h1>
        <div className="text-wrap text-left">
          <h1 className="text-2xl font-semibold opacity-85">Customer-first always</h1>
          <p>
            That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh crores of equity
            investments, making us India’s largest broker; contributing to 15% of daily retail
            exchange volumes in India.
          </p>
        </div>
        <div>
          <h1 className="text-2xl font-semibold opacity-85">No spam or gimmicks</h1>
          <p>
            No gimmicks, spam, "gamification", or annoying push notifications. High quality apps
            that you use at your pace, the way you like. <a href="">Our philosophies</a>
          </p>
        </div>
        <div>
          <h1 className="text-2xl font-semibold opacity-85">The Zerodha universe</h1>
          <p>
            Not just an app, but a whole ecosystem. Our investments in 30+ fintech startups offer
            you tailored services specific to your needs.
          </p>
        </div>
        <div>
          <h1 className="text-2xl font-semibold opacity-85">Do better with money</h1>
          <p>
            With initiatives like Nudge and Kill Switch, we don't just facilitate transactions, but
            actively help you do better with your money.
          </p>
        </div>
      </div>
      <div className="w-full md:w-auto mr-0 md:mr-10 flex flex-col items-center">
        <img src={ecosystem} alt="" className="w-full h-auto object-contain" />
        <div className="flex gap-3 justify-center mt-4">
          <a href="">Explore Our Products <i className="fa-solid fa-arrow-right"></i></a>
          <a href="">Try Kite <i className="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>
    </div>
  );
};


export default Stats
