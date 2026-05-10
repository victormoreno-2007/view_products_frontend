import { Route, Routes } from 'react-router-dom'
import LoginForm from './components/form/FormLogin';
import ProtectedRoute from './components/route/ProtectedRoute';
import CatalogPage from './features/catalog/pages/CatalogPage';
import UserStorePage from './features/catalog/pages/UserStorePage';
import DashboardPage from './pages/DashboardPage';
import { MainLayout } from './layouts/MainLayout';


function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<CatalogPage />} />
        <Route path="/store/:userId" element={<UserStorePage />} />
        <Route path="/login" element={<LoginForm />} />
        
        <Route
          path="/my-products"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        
        
      </Route>
    </Routes>
  );
}
export default App;

