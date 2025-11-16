import React from 'react'
import Hero from './Hero'
import LeftSection from './LeftSection'
import RightSection from './RightSection'
import Universe from './Universe'
import kite from '../../media/kite.png'
import coin from '../../media/coin.png'
import varsity from '../../media/varsity.png'
import console from '../../media/console.png'
import kiteConnect from '../../media/kiteconnect.png'

const ProductPage = () => {
  return (
    <>
     <Hero/>
     <LeftSection imageURL={kite}
     title = "Kite"
     description = "Our ultra-fast flagship trading platform with  streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
      />
     <RightSection imageURL = {console}
     title = "Console"
      description = "The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
      text = "Learn more"
     />
     <LeftSection imageURL={coin}
     title = "Coin"
     description = "Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
      />
     <RightSection imageURL = {kiteConnect}
     title = "Kite Connect API"
      description = "Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
       text= "Kite Connect"
     />
     <LeftSection imageURL={varsity}
     title = "Varsity mobile"
     description = "An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
     />

     <p className = "text-center font-semibold text-xl opacity-85 m-5">
     Want to know more about our technology stack? Check out the <a href="" className='text-blue-400 hover:text-gray-600'>Zerodha.tech</a> blog.
     </p>   
     <Universe/>
    </>
  )
}

export default ProductPage
