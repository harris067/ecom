import React from "react";
import { Form } from "react-bootstrap";

const CategoryFilter = ({ categories, selectedCategory, setSelectedCategory }) => {
  return (
    <Form.Select
      className="mb-3"
      value={selectedCategory}
      onChange={(e) => setSelectedCategory(e.target.value)}
    >
      <option value="">All Categories</option>
      {categories.map((cat) => (
        <option key={cat} value={cat}>
          {cat}
        </option>
      ))}
    </Form.Select>
  );
};

export default CategoryFilter;
