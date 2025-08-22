import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import ProductCard from "../components/ProductCard.jsx";
import SearchBar from "../components/SearchBar.jsx";
import CategoryFilter from "../components/CategoryFilter.jsx";
import PriceFilter from "../components/PriceFilter.jsx"; // optional
import SortFilter from "../components/SortFilter.jsx";
import { addToCart as addToCartAction } from "../store/cartSlice";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [minPrice, setMinPrice] = useState(""); // optional
  const [maxPrice, setMaxPrice] = useState(""); // optional
  const [sortOption, setSortOption] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 4;

  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addToCartAction(product));
  };

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("http://localhost:5000/products");
        if (!res.ok) throw new Error("Network error");
        const data = await res.json();
        setProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return <p>Loading…</p>;
  if (error) return <p>Error: {error}</p>;

  const categories = [...new Set(products.map((p) => p.category))];

  // Filter
  let filteredProducts = products.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? p.category === selectedCategory : true;
    const matchesMin = minPrice ? p.price >= parseFloat(minPrice) : true;
    const matchesMax = maxPrice ? p.price <= parseFloat(maxPrice) : true;
    return matchesSearch && matchesCategory && matchesMin && matchesMax;
  });

  // Sort
  if (sortOption === "price-asc") filteredProducts.sort((a, b) => a.price - b.price);
  else if (sortOption === "price-desc") filteredProducts.sort((a, b) => b.price - a.price);
  else if (sortOption === "name-asc") filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
  else if (sortOption === "name-desc") filteredProducts.sort((a, b) => b.title.localeCompare(a.title));

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
  const startIndex = (currentPage - 1) * productsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + productsPerPage);

  const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));

  return (
    <>
      <h1 className="h3 mb-4">Products</h1>

      {/* Filters */}
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <PriceFilter
        minPrice={minPrice}
        maxPrice={maxPrice}
        setMinPrice={setMinPrice}
        setMaxPrice={setMaxPrice}
      />
      <SortFilter sortOption={sortOption} setSortOption={setSortOption} />

      {/* Products */}
      <div className="row g-3">
        {paginatedProducts.length > 0 ? (
          paginatedProducts.map((p) => (
            <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={p.id} style={{ transition: "all 0.3s ease-in-out" }}>
              <ProductCard product={p} />
            </div>
          ))
        ) : (
          <div className="text-center py-5">
            <p>No products match your filters.</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="d-flex justify-content-center align-items-center mt-4 gap-2">
          <button className="btn btn-secondary" onClick={handlePrev} disabled={currentPage === 1}>
            Prev
          </button>
          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              className={`btn ${currentPage === i + 1 ? "btn-primary" : "btn-outline-primary"}`}
              onClick={() => setCurrentPage(i + 1)}
              style={{ minWidth: "40px" }}
            >
              {i + 1}
            </button>
          ))}
          <button className="btn btn-secondary" onClick={handleNext} disabled={currentPage === totalPages}>
            Next
          </button>
        </div>
      )}
    </>
  );
}
