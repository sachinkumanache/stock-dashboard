import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import stockData from "../data/stocks.json";

export default function StockDetails() {
  const { symbol } = useParams();
  const navigate = useNavigate();

  // find stock by symbol
  const stock = stockData.find(
    (s) => s.symbol.toLowerCase() === symbol.toLowerCase()
  );

  if (!stock) {
    return (
      <div className="container">
        <h2>Stock not found</h2>
        <button onClick={() => navigate(-1)} className="back-btn">
          ← Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBottom: "40px" }}>
      <button onClick={() => navigate(-1)} className="back-btn">
        ← Back
      </button>

      <h1 style={{ marginBottom: "4px" }}>{stock.company}</h1>
      <p style={{ color: "#64748b", marginBottom: "20px" }}>
        Detailed stock information and metrics.
      </p>

      {/* DETAILS CARD */}
      <div className="details-card">
        <h2 className="details-title">Key Information</h2>

        <div className="details-grid">
          <div className="detail-item">
            <span className="detail-label">Symbol</span>
            <span className="detail-value">{stock.symbol}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Current Price</span>
            <span className="detail-value">₹{stock.price.toFixed(2)}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Change %</span>
            <span
              className={
                stock.change >= 0 ? "detail-value positive" : "detail-value negative"
              }
            >
              {stock.change}%
            </span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Day High</span>
            <span className="detail-value">₹{stock.dayHigh}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Day Low</span>
            <span className="detail-value">₹{stock.dayLow}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">52 Week High</span>
            <span className="detail-value">₹{stock.weekHigh}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">52 Week Low</span>
            <span className="detail-value">₹{stock.weekLow}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Market Cap</span>
            <span className="detail-value">₹{stock.marketCap.toLocaleString()}</span>
          </div>

          <div className="detail-item">
            <span className="detail-label">Volume</span>
            <span className="detail-value">{stock.volume.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
