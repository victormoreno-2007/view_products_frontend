import { Route, Routes } from 'react-router-dom'
import './App.css'
import LoginForm from './components/form/FormLogin';
import ProtectedRoute from './components/route/ProtectedRoute';
import CatalogPage from './features/catalog/pages/CatalogPage';


function App() {
  return (
    <Routes>
    
      <Route path="/" element={<CatalogPage />} />
      <Route path="/login" element={<LoginForm />} />
      
      
      <Route path="/dashboard" element={
        <ProtectedRoute>
            <h1>Panel de control Privado</h1> 
        </ProtectedRoute>
      } />
    </Routes>
  );
}
export default App;

