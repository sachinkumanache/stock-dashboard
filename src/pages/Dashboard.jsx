import React, { useEffect, useState } from "react";
import stocksData from "../data/stocks.json";

import SearchBar from "../components/SearchBar";
import StockCard from "../components/StockCard";
import StockTable from "../components/StockTable";

export default function Dashboard() {
  const [stocks, setStocks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setTimeout(() => {
      setStocks(stocksData);
    }, 1500);
  }, []);

  if (!stocks.length) return <div className="container">Loading...</div>;

  const filteredStocks = stocks.filter(
    (s) =>
      s.company.toLowerCase().includes(search.toLowerCase()) ||
      s.symbol.toLowerCase().includes(search.toLowerCase())
  );

  const totalVolume = stocks.reduce((acc, cur) => acc + cur.volume, 0);

  const topGainer = [...stocks].sort((a, b) => b.change - a.change)[0];
  const topLoser = [...stocks].sort((a, b) => a.change - b.change)[0];

  return (
    <div className="container">
      {/* Page heading */}
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ marginBottom: "4px" }}>Stock Information Dashboard</h1>
        <p style={{ color: "#64748b", margin: 0 }}>
          Track NIFTY 50 stock performance, trends, and insights.
        </p>
      </div>

      {/* Search */}
      <div style={{ marginBottom: "20px" }}>
        <SearchBar search={search} setSearch={setSearch} />
      </div>

      {/* Stats Cards */}
      <StockCard
        totalVolume={totalVolume}
        topGainer={topGainer}
        topLoser={topLoser}
      />

      {/* Table */}
      <StockTable stocks={filteredStocks} />
    </div>
  );
}
