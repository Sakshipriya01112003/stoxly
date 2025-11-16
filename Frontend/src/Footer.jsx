import React from "react";
import logo from "../src/media/logo.svg"

const Footer = () => {
  return (
    <footer className="mx-10 md:mx-35">
      <div className="container bg-[#fbfbfb] mt-20 border-t-2  border-t-gray-300 mx-auto">
         {/* Upper Part */}
         <div className="flex flex-col md:flex-row justify-between gap-6 p-4">
              <div className="flex flex-col gap-3 md:w-1/4">
                <img src={logo} alt="" className="w-1/3 md:w-1/5" />
                <p className="text-sm">&copy; 2010 - 2025, Zerodha Broking Ltd. All rights reserved.</p>
                <div className="flex gap-3 text-xl">
                  <i className="fa-brands fa-x-twitter"></i>
                  <i className="fa-brands fa-facebook"></i>
                  <i className="fa-brands fa-linkedin"></i>
                  <i className="fa-brands fa-instagram"></i>
                  <i className="fa-brands fa-youtube"></i>
                  <i className="fa-brands fa-whatsapp"></i>
                  <i className="fa-brands fa-telegram"></i>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:w-3/4">
                <div>
                  <h1 className="font-semibold mb-2">Account</h1>
                  <ul className="space-y-1">
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Open demat account</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Minor demat account</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">NRI demat account</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Commodity</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Dematerialisation</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Fund transfer</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">MTF</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Referral program</li>
                  </ul>
                </div>

                <div>
                  <h1 className="font-semibold mb-2">Support</h1>
                  <ul className="space-y-1">
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Contact us</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Support portal</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">How to file a complaint?</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Status of your complaints</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Bulletin</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Circular</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Z-Connect blog</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Downloads</li>
                  </ul>
                </div>

                <div>
                  <h1 className="font-semibold mb-2">Company</h1>
                  <ul className="space-y-1">
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">About</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Philosphy</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Press & media</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Careers</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Zerodha Cares(CSR)</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Zerodha.tech</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Open source</li>
                  </ul>
                </div>

                <div>
                  <h1 className="font-semibold mb-2">Quick links</h1>
                  <ul className="space-y-1">
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Upcoming IPOs</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Brokerage charges</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Market holidays</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Economic calendar</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Calculators</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Markets</li>
                    <li className="opacity-85 hover:text-blue-900 cursor-pointer">Sectors</li>
                  </ul>
                </div>
              </div>
        </div>

        {/* Lower Part */}
        <div className="flex flex-col gap-2.5 text-xs opacity-75 font-sans text-wrap">
          <p>Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Commodity Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025; SEBI Registration no.: INZ000038238 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>
          <p>Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances</p>
          <p>Investments in securities market are subject to market risks; read all the related documents carefully before investing.</p>
          <p>Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.</p>
          <p>India's largest broker based on networth as per NSE. NSE broker factsheet</p>
          <p>"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.</p>
        </div>

        {/* Extra */}
        <div>
            <ul className="space-y-1 flex flex-wrap gap-3 text-sm mt-6 ">
                    <li className="opacity-70 hover:text-blue-900 cursor-pointer">NSE</li>
                    <li className="opacity-70 hover:text-blue-900 cursor-pointer">BSE</li>
                    <li className="opacity-70 hover:text-blue-900 cursor-pointer">MCX</li>
                    <li className="opacity-70 hover:text-blue-900 cursor-pointer">Terms & consditions</li>
                    <li className="opacity-70 hover:text-blue-900 cursor-pointer">Policies & procedures</li>
                    <li className="opacity-70 hover:text-blue-900 cursor-pointer">Privacy Policy</li>
                    <li className="opacity-70 hover:text-blue-900 cursor-pointer">Disclosure</li>
                    <li className="opacity-70 hover:text-blue-900 cursor-pointer">For investor's</li>
                     <li className="opacity-70 hover:text-blue-900 cursor-pointer">attention</li>
                      <li className="opacity-70 hover:text-blue-900 cursor-pointer">Investor charter</li>
                  </ul>
        </div>


      </div>
    </footer>
  );
};

export default Footer;
