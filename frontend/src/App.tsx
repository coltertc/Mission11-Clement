// App shell: cart state wraps the whole app so it persists while navigating between routes.
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import BookList from './BookList';
import CartPage from './pages/CartPage';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
