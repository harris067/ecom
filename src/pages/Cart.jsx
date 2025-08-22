import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, updateQuantity, clearCart } from "../store/cartSlice";
import { useState } from "react";

export default function Cart() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const [showSummary, setShowSummary] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleRemove = (id) => dispatch(removeFromCart(id));

  const handleQtyChange = (id, qty) => {
    if (qty < 1) return;
    dispatch(updateQuantity({ id, quantity: qty }));
  };

  const handleCheckout = () => setShowSummary(true);

  const handleConfirmOrder = () => {
    dispatch(clearCart());
    setShowSummary(false);
    setOrderConfirmed(true);
  };

  if (cartItems.length === 0 && !orderConfirmed) {
    return <p className="text-center mt-4">Your cart is empty.</p>;
  }

  if (orderConfirmed) {
    return (
      <div className="container mt-4 text-center">
        <h2>Order Confirmed!</h2>
        <p>Thank you for your purchase. Your order has been successfully placed.</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2>Your Cart</h2>

      {showSummary ? (
        <div className="card p-3">
          <h4>Order Summary</h4>
          {cartItems.map((item) => (
            <div
              key={item.product.id}
              className="d-flex justify-content-between align-items-center mb-2"
            >
              <div>{item.product.title} x {item.quantity}</div>
              <div>₹{(item.product.price * item.quantity).toFixed(2)}</div>
            </div>
          ))}
          <hr />
          <h5>Total: ₹{totalPrice.toFixed(2)}</h5>
          <button className="btn btn-success mt-2" onClick={handleConfirmOrder}>
            Confirm Order
          </button>
        </div>
      ) : (
        <>
          <div className="list-group mb-3">
            {cartItems.map((item) => (
              <div
                key={item.product.id}
                className="list-group-item d-flex align-items-center justify-content-between"
              >
                <div className="d-flex align-items-center gap-3">
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    style={{ width: "80px", height: "80px", objectFit: "contain" }}
                  />
                  <div>
                    <h5>{item.product.title}</h5>
                    <p className="mb-0">
                      ₹{item.product.price.toFixed(2)} x {item.quantity} = ₹
                      {(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </div>
                <div className="d-flex align-items-center gap-2">
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => handleQtyChange(item.product.id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={item.quantity}
                    onChange={(e) =>
                      handleQtyChange(item.product.id, Number(e.target.value))
                    }
                    className="form-control"
                    style={{ width: "60px" }}
                  />
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => handleQtyChange(item.product.id, item.quantity + 1)}
                  >
                    +
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleRemove(item.product.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <h4>Total: ₹{totalPrice.toFixed(2)}</h4>
          <button className="btn btn-primary mt-2" onClick={handleCheckout}>
            Checkout
          </button>
        </>
      )}
    </div>
  );
}
