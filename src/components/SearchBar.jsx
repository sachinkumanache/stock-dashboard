import React from "react";

export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      className="search"
      placeholder="Search stocks (company or symbol)..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
