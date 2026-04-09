import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Login from './screens/Login';
import Register from './screens/Register';
import Landing from './screens/Landing';
import Dashboard from './screens/Dashboard';
import ProductList from './screens/ProductList';
import Categories from './screens/Categories';
import AddProduct from './screens/AddProduct';
import ProductDetails from './screens/ProductDetails';
import ShareSelection from './screens/ShareSelection';
import Profile from './screens/Profile';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<Layout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        <Route path="/products/add" element={<AddProduct />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/share" element={<ShareSelection />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
