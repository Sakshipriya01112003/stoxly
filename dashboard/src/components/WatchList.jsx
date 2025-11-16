
import React, { useState } from 'react';
import { Tooltip, Grow } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import BarChartOutlinedIcon from '@mui/icons-material/BarChartOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';



import { watchlist } from '../data/data';

const WatchList = () => {
  return (
    <div className="border-r-2 w-full border-r-gray-300">
      <div className="flex justify-between gap-20 border-b-2 border-b-gray-200 p-3">
        <input
          type="text"
          placeholder="Search eg: infy, bse, nifty fut weekly, gold mcx"
          className="w-full"
        />
        <p>{watchlist.length}/50</p>
      </div>

      <ul className="flex flex-col">
        {watchlist.map((stock, index) => (
          <WatchListItem stock={stock} key={index} />
        ))}
      </ul>
    </div>
  );
};

export default WatchList;

const WatchListItem = ({ stock }) => {
  const [showWatchListActions, setShowWatchListActions] = useState(false);

  return (
    <li
      onMouseEnter={() => setShowWatchListActions(true)}
      onMouseLeave={() => setShowWatchListActions(false)}
      className="p-2 hover:bg-gray-100"
    >
      <div className="flex justify-between items-center">
        <p className={stock.isDown ? 'text-red-800' : 'text-emerald-400'}>
          {stock.name}
        </p>
        <div className="flex items-center gap-1">
          <p>{stock.percent}</p>
          <p>
            {stock.isDown ? (
            <KeyboardArrowDownIcon />
          ) : (
            <KeyboardArrowUpIcon />
          )}
          </p>
          <p>{stock.price}</p>
        </div>
      </div>

     {showWatchListActions && <WatchListActions uid={stock.name}/>}
      
    </li>
  );
};


const WatchListActions = ({uid}) => {
  return (
    <span>
      <span className='flex gap-2'>
        <Tooltip title="Buy (B)" placement='top' arrow TransitionComponent={Grow} className='bg-blue-700  text-white p-2 rounded-lg flex '>
          <button>Buy</button>
        </Tooltip>
        <Tooltip title="Sell (S)" placement='top' arrow TransitionComponent={Grow} className='bg-orange-700  text-white p-2 rounded-lg flex '>
          <button>Sell</button>
        </Tooltip>
         <Tooltip title="Analytics (A)" placement='top' arrow TransitionComponent={Grow} className='bg-white-700  bg-blue-400 p-2 h-auto rounded-lg flex '>
         <button>  <BarChartOutlinedIcon/></button>
        </Tooltip>

         <Tooltip title="More" placement='top' arrow TransitionComponent={Grow} className='bg-white-700  bg-cyan-300 p-2 rounded-lg flex '>
          <button><MoreHorizIcon/> </button>
        </Tooltip>
        
      </span>
    </span>
  )
}
