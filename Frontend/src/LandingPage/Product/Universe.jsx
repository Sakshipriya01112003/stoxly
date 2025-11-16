import React from "react";
import fund from '../../media/zerodhaFundhouse.png';
import sensibull from '../../media/sensibullLogo.svg';
import tijori from '../../media/tijori.svg';
import streak from '../../media/streakLogo.png';
import smallcase from '../../media/smallcaseLogo.png';
import ditto from '../../media/dittoLogo.png';

const partners = [
  {
    name: 'Zerodha Fund House',
    description:
      'Our asset management venture that is creating simple and transparent index funds to help you save for your goals.',
    logoUrl: fund,
  },
  {
    name: 'Sensibull',
    description:
      'Options trading platform that lets you create strategies, analyze positions, and examine data points like open interest, FII/DII, and more.',
    logoUrl: sensibull,
  },
  {
    name: 'Tijori',
    description:
      'Investment research platform that offers detailed insights on stocks, sectors, supply chains, and more.',
    logoUrl: tijori,
  },
  {
    name: 'Streak',
    description:
      'Systematic trading platform that allows you to create and backtest strategies without coding.',
    logoUrl: streak,
  },
  {
    name: 'smallcase',
    description:
      'Thematic investing platform that helps you invest in diversified baskets of stocks on ETFs.',
    logoUrl: smallcase,
  },
  {
    name: 'ditto',
    description:
      'Personalized advice on life and health insurance. No spam and no mis-selling.',
    logoUrl: ditto,
  },
];

const Universe = () => (
  <section className="container mx-auto px-4 py-12 text-center ">
    <h2 className="text-3xl font-semibold mb-2">The Zerodha Universe</h2>
    <p className="text-gray-600 mb-8">
      Extend your trading and investment experience even further with our partner platforms
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      {partners.map((partner) => (
        <div key={partner.name} className="flex flex-col items-center space-y-4 px-4">
          <img
            src={partner.logoUrl}
            alt={partner.name}
            className="h-8 sm:h-12 md:h-16 object-contain"
          />
          <h3 className="text-xl font-medium">{partner.name}</h3>
          <p className="text-gray-600">{partner.description}</p>
        </div>
      ))}
    </div>

    <button className="mt-12 bg-blue-600 text-white px-8 py-3 rounded-md hover:bg-gray-700 transition cursor-pointer">
      Sign up for free
    </button>
  </section>
);

export default Universe;
