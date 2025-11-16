import React from 'react'
import varsity from "../../media/education.svg"

// const Education = () => {
//   return (
//     <div className = 'container flex gap-5 mt-15'>
//       <div>
//          <img src={varsity} alt="" />
//       </div>
//       <div className='text-left flex flex-col gap-3 '>
//         <h1>Free and open market education</h1>
//         <p>Varsity, the largest online stock market education book in the world covering everything from the basics to advanced trading.</p>
//         <a href="" className='text-blue-400 hover:text-grey-400'>Varsity <i class="fa-solid fa-arrow-right"></i> </a>
//         <p>TradingQ&A, the most active trading and investment community in India for all your market related queries.</p>
//           <a href="" className='text-blue-400 hover:text-grey-400'>TRadingQ&A <i class="fa-solid fa-arrow-right"></i> </a>
//       </div>
     
//     </div>
//   )
// }

const Education = () => {
  return (
    <div className="container mx-auto flex flex-col md:flex-row gap-5 mt-15 px-4">
      <div className="w-full md:w-auto">
         <img src={varsity} alt="" className="w-full h-auto object-contain" />
      </div>
      <div className="text-left flex flex-col gap-3 w-full md:w-auto">
        <h1>Free and open market education</h1>
        <p>
          Varsity, the largest online stock market education book in the world covering everything
          from the basics to advanced trading.
        </p>
        <a href="" className="text-blue-400 hover:text-grey-400">
          Varsity <i className="fa-solid fa-arrow-right"></i>
        </a>
        <p>
          TradingQ&A, the most active trading and investment community in India for all your market
          related queries.
        </p>
        <a href="" className="text-blue-400 hover:text-grey-400">
          TRadingQ&A <i className="fa-solid fa-arrow-right"></i>
        </a>
      </div>
    </div>
  );
};


export default Education
