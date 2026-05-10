import { Route, Routes } from 'react-router-dom'
import './App.css'
import LoginForm from './components/form/FormLogin';
import ProtectedRoute from './components/route/ProtectedRoute';


function App() {
  return (
    <Routes>
    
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

