// Compact cart preview on the book list: link to full cart, item count, and cart total.
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

// #notcoveredinthevideos — Bootstrap badge for cart count: `badge` + `text-bg-primary` on the span below.

function CartSummary() {
  const navigate = useNavigate();
  const { cart } = useCart();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce(
    (sum, item) => sum + item.quantity * item.price,
    0,
  );

  return (
    <div className="d-flex align-items-center gap-3">
      <button
        type="button"
        className="btn btn-outline-primary"
        onClick={() => navigate('/cart')}
      >
        Cart{' '}
        <span className="badge text-bg-primary ms-2">
          {totalItems}
        </span>
      </button>
      <div className="text-end">
        <div className="small text-muted">Total</div>
        <div className="fw-semibold">${total.toFixed(2)}</div>
      </div>
    </div>
  );
}

export default CartSummary;

