import { useDispatch, useSelector } from "react-redux";
import { addToCart, updateQuantity, removeFromCart } from "../store/cartSlice";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  //const cartItem = cartItems.find((item) => item.product.id === product.id);
const cartItem = cartItems.find((item) => Number(item.product.id) === Number(product.id));

  const handleAdd = () => {
    dispatch(addToCart(product));
  };

  const handleIncrement = () => {
    dispatch(updateQuantity({ id: product.id, quantity: cartItem.quantity + 1 }));
  };

  const handleDecrement = () => {
    if (cartItem.quantity === 1) {
      dispatch(removeFromCart(product.id));
    } else {
      dispatch(updateQuantity({ id: product.id, quantity: cartItem.quantity - 1 }));
    }
  };

  return (
    <div className="card h-100">
      <Link to={`/product/${product.id}`} className="text-decoration-none text-dark">
        <img
          src={product.image}
          className="card-img-top object-fit-contain p-3"
          style={{ height: "180px" }}
          alt={product.title}
        />
        <div className="card-body d-flex flex-column">
          <h2 className="h6 card-title mb-1">{product.title}</h2>
          <p className="text-muted small mb-2">{product.category}</p>
          <p className="fw-bold mb-3">₹{Number(product.price).toFixed(2)}</p>
        </div>
      </Link>

      {cartItem ? (
        <div className="d-flex justify-content-between align-items-center mt-auto">
          <button className="btn btn-outline-secondary" onClick={handleDecrement}>
            -
          </button>
          <span className="mx-2">{cartItem.quantity}</span>
          <button className="btn btn-outline-secondary" onClick={handleIncrement}>
            +
          </button>
        </div>
      ) : (
        <button className="btn btn-primary mt-auto" onClick={handleAdd}>
          Add to Cart
        </button>
      )}
    </div>
  );
}
