// Full cart view: line items with unit price, quantity, subtotal; Continue Shopping returns to home.
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

// #notcoveredinthevideos — Bootstrap table with striped rows: `table` + `table-striped` + `table-bordered`.

function CartPage() {
  const navigate = useNavigate();
  const { cart, removeFromCart, clearCart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0,
  );

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">Your Shopping Cart</h2>
        <div className="d-flex gap-2">
          <button
            type="button"
            className="btn btn-outline-danger"
            disabled={cart.length === 0}
            onClick={clearCart}
          >
            Clear
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/')}
          >
            Continue Shopping
          </button>
        </div>
      </div>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {/* Striped rows + borders for readability */}
          <table className="table table-striped table-bordered align-middle">
            <thead>
              <tr>
                <th>Book</th>
                <th className="text-end">Unit Price</th>
                <th className="text-center">Quantity</th>
                <th className="text-end">Subtotal</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => {
                const subtotal = item.quantity * item.price;
                return (
                  <tr key={item.bookId}>
                    <td>{item.title}</td>
                    <td className="text-end">
                      ${item.price.toFixed(2)}
                    </td>
                    <td className="text-center">{item.quantity}</td>
                    <td className="text-end">${subtotal.toFixed(2)}</td>
                    <td className="text-end">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary"
                        onClick={() => removeFromCart(item.bookId)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div className="d-flex justify-content-end">
            <div className="fs-5 fw-semibold">
              Total: ${total.toFixed(2)}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default CartPage;

