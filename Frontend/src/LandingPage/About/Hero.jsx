import React from 'react'

const Hero = () => {
  return (
    <div className="container mx-auto">
      <div className=" my-30">
        <h1 className="text-center font-semibold text-2xl my-30 opacity-80">
          We pioneered the discount broking model in India.
          <br />
          Now, we are breaking ground with our technology.
        </h1>
        <div className='border-b-2 border-b-gray-100'></div>
      </div>
{/* 
      <div className='flex gap-4 font-normal text-md  sm:mx-10 md:mx-20 sm: flex flex-col lg:mx-35'>
        <div className='flex flex-col gap-2'>
        <p>We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers that traders and investors face in India in terms of cost, support, and technology. We named the company Zerodha, a combination of Zero and "Rodha", the Sanskrit word for barrier.</p>
        <p>Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.</p>
        <p>Over 1.6+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, contributing over 15% of all Indian retail trading volumes.</p>
        </div>
        <div className='flex flex-col gap-2'>
           <p>In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors</p>
           <p><a href="">Rainmeter</a>, our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.</p>
           <p>And yet, we are always up to something new every day. Catch up on the latest updates on our <a href="">blog</a> or see what the media is <a href="">saying about us</a> or learn more about our business and product <a href="">philosophies</a>.</p>
        </div>
      </div> */}
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 font-normal text-md sm:mx-10 md:mx-20 lg:mx-36">
  <div className="flex flex-col gap-2">
    <p>
      We kick-started operations on the 15th of August, 2010 with the goal of breaking all barriers that traders and investors face in India in terms of cost, support, and technology. We named the company Zerodha, a combination of Zero and "Rodha", the Sanskrit word for barrier.
    </p>
    <p>
      Today, our disruptive pricing models and in-house technology have made us the biggest stock broker in India.
    </p>
    <p>
      Over 1.6+ crore clients place billions of orders every year through our powerful ecosystem of investment platforms, contributing over 15% of all Indian retail trading volumes.
    </p>
  </div>
  <div className="flex flex-col gap-2">
    <p>
      In addition, we run a number of popular open online educational and community initiatives to empower retail traders and investors
    </p>
    <p>
      <a href="">Rainmeter</a>, our fintech fund and incubator, has invested in several fintech startups with the goal of growing the Indian capital markets.
    </p>
    <p>
      And yet, we are always up to something new every day. Catch up on the latest updates on our <a href="">blog</a> or see what the media is <a href="">saying about us</a> or learn more about our business and product <a href="">philosophies</a>.
    </p>
  </div>
</div>

      

    </div>
  )
}

export default Hero
