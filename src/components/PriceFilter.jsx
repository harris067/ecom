import React from "react";

export default function PriceFilter({ minPrice, maxPrice, setMinPrice, setMaxPrice }) {
  return (
    <div className="mb-3">
      <h6>Price Range</h6>
      <div className="d-flex gap-2">
        <input
          type="number"
          className="form-control"
          placeholder="Min"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
        <input
          type="number"
          className="form-control"
          placeholder="Max"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>
    </div>
  );
}
