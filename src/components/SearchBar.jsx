import React from "react";
import { Form } from "react-bootstrap";

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <Form className="mb-3">
      <Form.Control
        type="text"
        placeholder="Search products..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />
    </Form>
  );
};

export default SearchBar;
