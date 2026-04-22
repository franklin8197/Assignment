import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import ProductList from './pages/ProductList';
import Profile from './pages/Profile';
import Layout from './components/Layout';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route element={<Layout />}>
        <Route path="/products" element={<ProductList />} />
        <Route path="/profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}
