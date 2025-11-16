import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Positions = () => {
  const [allPositions, setAllPositions] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:3001/allPositions").then((res) => {
      console.log(res.data);
      setAllPositions(res.data);
    });
  }, []);

  return (
    <>
      <h3 className="p-2">Positions ({allPositions.length})</h3>
      <div className="border-t-2 border-b-2 border-gray-300 p-4 ">
        <table className="table-auto w-full border-collapse">
          <thead className="bg-gray-100">
            <tr className="opacity-70 font-normal">
              <th className="border px-4 py-2 text-left">Product</th>
              <th className="border px-4 py-2 text-left">Instrument</th>
              <th className="border px-4 py-2 text-left">Qty.</th>
              <th className="border px-4 py-2 text-left">Avg.</th>
              <th className="border px-4 py-2 text-left">LTP</th>
              <th className="border px-4 py-2 text-left">P&L</th>
              <th className="border px-4 py-2 text-left">Chg.</th>
            </tr>
          </thead>
          <tbody>
            {allPositions.map((stock, index) => {
              const currentValue = stock.price * stock.qty;
              const pl = currentValue - stock.avg * stock.qty;
              const isProfit = pl >= 0;
              const profClass = isProfit ? 'text-green-600' : 'text-red-600';
              const dayClass = stock.isLoss ? 'text-red-600' : 'text-green-600';

              return (
                <tr key={index} className="border-t last:border-b">
                  <td className="border px-4 py-2">{stock.product}</td>
                  <td className="border px-4 py-2">{stock.name}</td>
                  <td className="border px-4 py-2">{stock.qty}</td>
                  <td className="border px-4 py-2">{stock.avg.toFixed(2)}</td>
                  <td className="border px-4 py-2">{stock.price.toFixed(2)}</td>
                  <td className={`border px-4 py-2 ${profClass}`}>
                    {pl.toFixed(2)}
                  </td>
                  <td className={`border px-4 py-2 ${dayClass}`}>
                    {stock.day}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Positions;
