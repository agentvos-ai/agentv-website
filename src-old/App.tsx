import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ScrollToTop from './components/layout/ScrollToTop';
import Home from './pages/Home';
import Solution from './pages/Solution';
import Docs from './pages/Docs';
import ModelWars from './pages/ModelWars';
import PricingPage from './pages/Pricing';
import Company from './pages/Company';
import Insights from './pages/Insights';
import InsightDetail from './pages/InsightDetail';
import Contact from './pages/Contact';
import BookDemo from './pages/BookDemo';
import Webinars from './pages/Webinars';
import AesSpec from './pages/AesSpec';
import Privacy from './pages/Privacy';
import Careers from './pages/Careers';
import Terms from './pages/Terms';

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
          <Route path="company" element={<Company />} />
          <Route path="insights" element={<Insights />} />
          <Route path="insights/:id" element={<InsightDetail />} />
          <Route path="contact" element={<Contact />} />
          <Route path="book-demo" element={<BookDemo />} />
          <Route path="webinars" element={<Webinars />} />
          <Route path="docs/aes-spec" element={<AesSpec />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="careers" element={<Careers />} />
          <Route path="terms" element={<Terms />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
