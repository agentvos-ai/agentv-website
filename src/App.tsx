import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/layout/ScrollToTop';
import Home from './pages/Home';
import Solution from './pages/Solution';
import Docs from './pages/Docs';
import ModelWars from './pages/ModelWars';
import PricingPage from './pages/Pricing';
import Blog from './pages/Blog';
import Company from './pages/Company';
import Insights from './pages/Insights';
import Contact from './pages/Contact';
import BookDemo from './pages/BookDemo';

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="solution" element={<Solution />} />
          <Route path="docs" element={<Docs />} />
          <Route path="model-wars" element={<ModelWars />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="blog" element={<Blog />} />
          <Route path="company" element={<Company />} />
          <Route path="insights" element={<Insights />} />
          <Route path="contact" element={<Contact />} />
          <Route path="book-demo" element={<BookDemo />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
