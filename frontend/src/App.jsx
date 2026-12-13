// src/App.jsx
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { BranchProvider } from './context/BranchContext';
import AppRouter from './routes/AppRouter';

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BranchProvider>
          <BrowserRouter>
            <AppRouter />
          </BrowserRouter>
        </BranchProvider>
      </CartProvider>
    </AuthProvider>
  );
}