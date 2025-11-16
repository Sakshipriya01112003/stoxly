import React from 'react'
import {useState , useEffect} from 'react'

import axios from 'axios'
const Holdings = () => {
  const [allHoldings , setAllHoldings] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/allHoldings").then((res) => {
      //console.log(res.data);
      setAllHoldings(res.data);
    })
  }, []) // this will render only one time //first render
  return (
    <>
      <h3 className="p-2">Holdings ({allHoldings.length})</h3>

      <div className="border-t-2 border-b-2 border-t-gray-300 border-b-gray-300 p-3 ">
        <table className="min-w-full">
              <thead className="opacity-70 font-normal">
                <tr>
                  <th className="px-4">Instrument</th>
                  <th className="px-4">Qty.</th>
                  <th className="px-4">Avg. cost</th>
                  <th className="px-4">LTP</th>
                  <th className="px-4">Cur. val</th>
                  <th className="px-4">P&L</th>
                  <th className="px-4">Net chg.</th>
                  <th className="px-4">Day chg.</th>
                </tr>
              </thead>
              <tbody>
                {allHoldings.map((stock, index) => {
                  const curValue = stock.price * stock.qty;
                  const isProfit = curValue - stock.avg * stock.qty >= 0.0;
                  const profClass = isProfit ? 'text-green-600' : 'text-red-600';
            const dayClass = stock.isLoss ? 'text-red-600' : 'text-green-600';

                  return (
                    <tr className="opacity-70 font-normal" key={index}>
                      <td className="px-4">{stock.name}</td>
                      <td className="px-4">{stock.qty}</td>
                      <td className="px-4">{stock.avg.toFixed(2)}</td>
                      <td className="px-4">{stock.price.toFixed(2)}</td>
                      <td className="px-4">{curValue.toFixed(2)}</td>
                      <td className={`px-4 ${profClass}`}>
                        {(curValue - stock.avg * stock.qty).toFixed(2)}
                      </td>
                      <td className="px-4">{stock.net}</td>
                      <td className={`px-4 ${dayClass}`}>{stock.day}</td>
                    </tr>
                  );
                })}
              </tbody>
          </table>
 
      </div>

      <div className="flex flex-wrap  gap-2 mt-35 justify-evenly items-center">
        <div>
          <h1 className='text-3xl font-semibold'>29,875.</h1>
          <p className='opacity-70'>55</p>
          <p className='opacity-70' >Total investment</p>
        </div>
        <div>
          <h1 className='text-3xl font-semibold'>31,428.</h1>
          <p className='opacity-70'>95</p>
          <p className='opacity-70' >Current value</p>
        </div>
        <div className='flex flex-col gap-2.5'>
          <h1  className='text-emerald-500 text-3xl font-semibold '>1,553.40 (+5.20%)</h1>
          <p className='opacity-70'>P&amp;L</p>
        </div>
      </div>
    </>
  )
}

export default Holdings
