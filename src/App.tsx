import { Navigate, Route, Routes } from 'react-router-dom'
import LoginForm from './components/form/FormLogin';
import ProtectedRoute from './components/route/ProtectedRoute';
import CatalogPage from './features/catalog/pages/CatalogPage';
import UserStorePage from './features/catalog/pages/UserStorePage';
import { MainLayout } from './layouts/MainLayout';
import DashboardPage from './features/products/pages/DashboardPage';
import { CreateProductFormStructure } from './features/products/pages/CreateProductPage';
import Editproduct from './features/products/pages/Editproductpage';
import FormRegister from './components/form/FormRegister';
import { ProductDetailPage } from './features/catalog/pages/ProductDetailPage';


function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/producto/:id"
          element={
            <ProtectedRoute>
              <ProductDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/catalog"
          element={
            <ProtectedRoute>
              <CatalogPage />
            </ProtectedRoute>
          }
        />
        <Route path="/my-products" element={<Navigate to="/" replace />} />
        <Route path="/store/:userId" element={<UserStorePage />} />

        <Route 
          path="/login" 
          element={
            <section className="flex grow items-center justify-center bg-[radial-gradient(circle_at_top_left,rgba(44,170,255,0.18),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(94,58,226,0.24),transparent_36%),linear-gradient(180deg,#07071A_0%,#0B1029_100%)] px-5 py-10">
              <LoginForm />
            </section>
          } 
        />

        

        <Route 
          path="/register" 
          element={
            <section className="flex grow items-center justify-center bg-[radial-gradient(circle_at_top_right,rgba(44,170,255,0.18),transparent_32%),radial-gradient(circle_at_bottom_left,rgba(94,58,226,0.24),transparent_36%),linear-gradient(180deg,#07071A_0%,#0B1029_100%)] px-5 py-10">
              <FormRegister />
            </section>
          } 
        />

        <Route
          path="/create-product"
          element={
            <ProtectedRoute>
              <CreateProductFormStructure />
            </ProtectedRoute>
          }
        />
        <Route
          path="/edit-product/:id"
          element={
            <ProtectedRoute>
              <Editproduct />
            </ProtectedRoute>
          }
        />

      </Route>
    </Routes>
  );
}

export default App;