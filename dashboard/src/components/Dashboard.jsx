import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Apps from './Apps'
import Funds from "./Funds";
import Holdings from "./Holdings";

import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import Topbar from './Topbar';
import {GeneralContextProvider} from './GeneralContext'


const Dashboard = () => {
  return (
    <div className='grid grid-cols-2'>
        <GeneralContextProvider>
           <WatchList />
       </GeneralContextProvider>
      <div>
        <Routes>
          <Route exact path="/" element={<Summary />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/holdings" element={<Holdings />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds />} />
          <Route path="/apps" element={<Apps />} />
        </Routes>
      </div>
    </div>
  )
}

export default Dashboard
