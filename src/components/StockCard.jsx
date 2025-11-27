import React from "react";

const StockCard = ({ totalVolume, topGainer, topLoser }) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "16px",
        marginBottom: "24px",
      }}
    >
      <div className="info-card">
        <h3>Total Volume</h3>
        <p className="info-value">{totalVolume.toLocaleString()}</p>
      </div>

      <div className="info-card">
        <h3>Top Gainer</h3>
        <p className="info-value" style={{ color: "#16a34a" }}>
          {topGainer?.symbol} ({topGainer?.change}%)
        </p>
      </div>

      <div className="info-card">
        <h3>Top Loser</h3>
        <p className="info-value" style={{ color: "#dc2626" }}>
          {topLoser?.symbol} ({topLoser?.change}%)
        </p>
      </div>
    </div>
  );
};

export default StockCard;
