import { Route, Routes } from 'react-router-dom';
import Layout from './components/common/layout.jsx';
import BrandPage from './pages/brand-page.jsx';
import BusinessPage from './pages/business-page.jsx';
import ContactPage from './pages/contact-page.jsx';
import HomePage from './pages/home-page.jsx';
import NotFoundPage from './pages/not-found-page.jsx';
import ProductDetailPage from './pages/product-detail-page.jsx';
import ProjectDetailPage from './pages/project-detail-page.jsx';
import ProjectsPage from './pages/projects-page.jsx';
import ProductsPage from './pages/products-page.jsx';
import SpacesPage from './pages/spaces-page.jsx';

function App() {
  return (
    <Routes>
      <Route element={ <Layout /> }>
        <Route index element={ <HomePage /> } />
        <Route path='products' element={ <ProductsPage /> } />
        <Route path='products/:productId' element={ <ProductDetailPage /> } />
        <Route path='spaces' element={ <SpacesPage /> } />
        <Route path='projects' element={ <ProjectsPage /> } />
        <Route path='projects/:projectId' element={ <ProjectDetailPage /> } />
        <Route path='brand' element={ <BrandPage /> } />
        <Route path='business' element={ <BusinessPage /> } />
        <Route path='contact' element={ <ContactPage /> } />
        <Route path='*' element={ <NotFoundPage /> } />
      </Route>
    </Routes>
  );
}

export default App;
