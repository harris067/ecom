import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Carousel } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, updateQuantity, removeFromCart } from "../store/cartSlice";

export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`http://localhost:5000/products/${id}`);
        if (!res.ok) throw new Error("Network error");
        const data = await res.json();
        setProduct({ ...data, id: Number(data.id) }); // ensure ID is number
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  if (loading) return <p>Loading product...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!product) return <p>Product not found</p>;

  const images = product.images || [product.image];

  // check if product is in cart
  const cartItem = cartItems.find((item) => item.product.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  // handlers
  const handleAddToCart = () => dispatch(addToCart(product));
  const handleIncrement = () =>
    dispatch(updateQuantity({ id: product.id, quantity: quantity + 1 }));
  const handleDecrement = () => {
    if (quantity === 1) dispatch(removeFromCart(product.id));
    else dispatch(updateQuantity({ id: product.id, quantity: quantity - 1 }));
  };

  return (
    <div className="container mt-4">
      <h2>{product.title}</h2>

      {/* Carousel */}
      <Carousel className="mb-3">
        {images.map((img, idx) => (
          <Carousel.Item key={idx}>
            <img
              src={img}
              alt={`${product.title} ${idx + 1}`}
              className="d-block w-100"
              style={{ maxHeight: "400px", objectFit: "contain" }}
            />
          </Carousel.Item>
        ))}
      </Carousel>

      <p>{product.description}</p>
      <p><strong>Price:</strong> ₹{product.price}</p>
      <p><strong>Category:</strong> {product.category}</p>
      <p><strong>Rating:</strong> {product.rating}</p>

      {/* Add to Cart / Quantity Controls */}
      {quantity === 0 ? (
        <button className="btn btn-primary mt-3" onClick={handleAddToCart}>
          Add to Cart
        </button>
      ) : (
        <div className="d-flex align-items-center mt-3 gap-2">
          <button className="btn btn-secondary" onClick={handleDecrement}>-</button>
          <span className="fw-bold">{quantity}</span>
          <button className="btn btn-secondary" onClick={handleIncrement}>+</button>
        </div>
      )}
    </div>
  );
}
