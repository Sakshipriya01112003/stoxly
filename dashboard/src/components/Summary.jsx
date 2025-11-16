import React from 'react'

const Summary = () => {
  return (
     <>
      <div className="flex justify-baseline border-b-2 border-b-gray-400 mt-30">
        <h6 className='font-semibold text-lg'>Hi, User!</h6>
       
      </div>

      <div className='flex justify-around border-b-2 border-b-gray-400'>
       
        <div className='flex flex-col gap-19 text-left'>
          <p>Equity</p>
          <h1 className='text-semibold text-3xl'>3.74k</h1>
          <p className='opacity-80'>Margin available</p>
        </div>

        <div className='flex flex-col justify-center items-center opacity-80'>
          <p>Margins used 0</p>
          <p>Opening balance 3.74k</p>
        </div>
      
      </div>

      <div>
        <p className=' mt-30 text-left'>Holdings(13)</p>
        <p></p>
      </div>
    </>
  )
}

export default Summary
