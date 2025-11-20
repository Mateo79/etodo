import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../utils/auth';

const LogoutPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    logout();
    const timer = setTimeout(() => {
      navigate('/login');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col relative">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/corse.png')",
          backgroundPosition: 'center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          filter: 'blur(8px)',
        }}
      ></div>

      <div className="relative z-10 min-h-screen flex flex-col bg-white/80">
        <header className="bg-white border-b-2 border-gray-200 p-8 text-center">
          <h1 className="text-4xl font-semibold text-gray-800">📅 E-Todo 📅</h1>
        </header>

        <main className="flex-1 flex justify-center items-center p-8">
          <div className="bg-white p-12 rounded-lg shadow-lg border border-gray-300 text-center">
            <h2 className="text-3xl text-gray-800 mb-4">Déconnexion...</h2>
            <p className="text-gray-600 mb-8 text-lg">Vous serez redirigé vers la page de connexion.</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default LogoutPage;