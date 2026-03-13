import { Link } from "react-router-dom";

function CartPage({ cart, onUpdateQuantity, onRemoveItem }) {

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div>
        <p>Your cart is empty</p>
        <Link to="/">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div>

      <h1>Cart</h1>

      {cart.map(item => (
        <div key={item.id}>

          <h3>{item.name}</h3>
          <p>₹{item.price}</p>

          <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>
            -
          </button>

          {item.quantity}

          <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>
            +
          </button>

          <button onClick={() => onRemoveItem(item.id)}>
            Remove
          </button>

        </div>
      ))}

      <h2>Total: ₹{total}</h2>

    </div>
  );
}

export default CartPage;