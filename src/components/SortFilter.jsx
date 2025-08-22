// src/components/SortFilter.jsx
import React from "react";

export default function SortFilter({ sortOption, setSortOption }) {
  return (
    <div className="mb-3">
      <label className="form-label fw-bold">Sort by</label>
      <select
        className="form-select"
        value={sortOption}
        onChange={(e) => setSortOption(e.target.value)}
      >
        <option value="">Default</option>
        <option value="price-asc">Price: Low → High</option>
        <option value="price-desc">Price: High → Low</option>
        <option value="name-asc">Name: A → Z</option>
        <option value="name-desc">Name: Z → A</option>
      </select>
    </div>
  );
}
