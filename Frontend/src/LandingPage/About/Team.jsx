import React from "react";
import person from '../../media/nithinKamath.jpg'

const Team = () => {
  return (

            <div className="mt-10">
          <section className="container mx-auto px-4 flex flex-col lg:flex-row justify-center items-center gap-8 p-6 sm:p-10 md:p-16">
            <div className="flex flex-col items-center lg:items-start">
              <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 flex-shrink-0">
                <img
                  src={person}
                  alt="Nithin Kamath"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <p className="mt-4 text-lg font-medium">Nithin Kamath</p>
              <p className="text-gray-600">Founder, CEO</p>
            </div>

            {/* Text Content */}
            <div className="flex flex-col text-center lg:text-left space-y-4 max-w-2xl">
              <h2 className="text-xl sm:text-2xl font-semibold">People</h2>
              <p>
                Nithin bootstrapped and founded Zerodha in 2010 to overcome the hurdles he faced during
                his decade-long stint as a trader. Today, Zerodha has changed the landscape of the Indian
                broking industry.
              </p>
              <p>
                He is a member of the SEBI Secondary Market Advisory Committee (SMAC) and the Market Data
                Advisory Committee (MDAC).
              </p>
              <p>Playing basketball is his zen.</p>
              <p className="pt-2">
                Connect on{' '}
                <a href="#" className="text-blue-600 hover:underline">
                  Homepage
                </a>{' '}
                /{' '}
                <a href="#" className="text-blue-600 hover:underline">
                  TradingQnA
                </a>{' '}
                /{' '}
                <a href="#" className="text-blue-600 hover:underline">
                  Twitter
                </a>
              </p>
            </div>
          </section>
        </div>

  );
};

export default Team;
