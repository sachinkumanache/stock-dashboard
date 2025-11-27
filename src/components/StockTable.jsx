import React from "react";
import { useNavigate } from "react-router-dom";

export default function StockTable({ stocks }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Symbol</th>
              <th>Price</th>
              <th>Change %</th>
              <th>Volume</th>
            </tr>
          </thead>

          <tbody>
            {stocks.length > 0 ? (
              stocks.map((stock) => (
                <tr
                  key={stock.symbol}
                  className="row-hover"
                  onClick={() => navigate(`/stock/${stock.symbol}`)}
                >
                  <td>{stock.company}</td>
                  <td>{stock.symbol}</td>
                  <td>{stock.price.toFixed(2)}</td>
                  <td className={stock.change >= 0 ? "positive" : "negative"}>
                    {stock.change}%
                  </td>
                  <td>{stock.volume.toLocaleString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  style={{ textAlign: "center", padding: "12px" }}
                >
                  No matching stocks found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
