import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Product from './pages/Product';
import Docs from './pages/Docs';
import PricingPage from './pages/Pricing';
import Blog from './pages/Blog';
import Company from './pages/Company';
import Insights from './pages/Insights';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="product" element={<Product />} />
        <Route path="docs" element={<Docs />} />
        <Route path="pricing" element={<PricingPage />} />
        <Route path="blog" element={<Blog />} />
        <Route path="company" element={<Company />} />
        <Route path="insights" element={<Insights />} />
      </Route>
    </Routes>
  );
}

export default App;
