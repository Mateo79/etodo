import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { isAuthenticated } from './utils/auth';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TodosPage from './pages/TodosPage';
import Calendar from './components/Calendar';
import LogoutPage from './pages/LogoutPage';

// Route protégée : redirige vers /login si non authentifié
const ProtectedRoute = ({ children }) => {
  return isAuthenticated() ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Routes publiques */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/logout" element={<LogoutPage />} />

        {/* Routes protégées */}
        <Route path="/todos" element={
          <ProtectedRoute>
            <TodosPage />
          </ProtectedRoute>
        } />
        <Route path="/calendar" element={
          <ProtectedRoute>
            <Calendar />
          </ProtectedRoute>
        } />

        {/* Redirection racine */}
        <Route path="/" element={
          <Navigate to={isAuthenticated() ? "/todos" : "/login"} />
        } />

        {/* Redirection wildcard */}
        <Route path="*" element={
          <Navigate to={isAuthenticated() ? "/todos" : "/login"} />
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;