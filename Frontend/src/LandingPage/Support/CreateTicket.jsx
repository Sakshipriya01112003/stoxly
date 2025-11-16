import React, { useState } from 'react';
import { FaPlus, FaChevronDown } from 'react-icons/fa';

const faqs = [
  { title: 'Account Opening', icon: <FaPlus /> },
  { title: 'Your Zerodha Account', icon: <FaPlus /> },
  { title: 'Kite', icon: <FaPlus /> },
  { title: 'Funds', icon: <FaPlus /> },
  { title: 'Console', icon: <FaPlus /> },
  { title: 'Coin', icon: <FaPlus /> },
];

const quickLinks = [
  'Track account opening',
  'Track segment activation',
  'Intraday margins',
  'Kite user manual',
];

const Announcements = [
  'Exclusion of F&O contracts on 8 securities from August 29, 2025',
  'F&O contract expiry day changes',
];

const  CreateTicket = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
  
      <div className="space-y-2 lg:col-span-2">
        {faqs.map((faq, idx) => (
          <div key={idx} className="border rounded-md overflow-hidden">
            <button
              onClick={() => toggle(idx)}
              className="w-full flex justify-between items-center p-4 bg-gray-100 hover:bg-gray-200 transition"
            >
              <div className="flex items-center gap-2">
                {faq.icon}
                <span className="font-medium">{faq.title}</span>
              </div>
              <FaChevronDown className={`transform transition ${openIndex === idx ? 'rotate-180' : ''}`} />
            </button>
            {openIndex === idx && (
              <div className="p-4 bg-white">
            
                <p className="text-sm text-gray-600">Additional details for {faq.title} go here.</p>
              </div>
            )}
          </div>
        ))}
      </div>

   
      <div className="space-y-6 lg:space-y-8">
        <div className="bg-yellow-50 p-4 rounded">
          <ul className="list-disc list-inside space-y-2">
            {Announcements.map((note, idx) => (
              <li key={idx}>
                <a href="#" className="text-blue-600 hover:underline">{note}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-gray-100 p-4 rounded">
          <h4 className="font-semibold mb-2">Quick links</h4>
          <ul className="list-decimal list-inside space-y-1">
            {quickLinks.map((link, idx) => (
              <li key={idx}>
                <a href="#" className="text-blue-600 hover:underline">{link}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default CreateTicket;
