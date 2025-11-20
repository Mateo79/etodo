import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../utils/auth';
import { registerUser } from '../services/api';

const RegisterPage = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');        // nom
  const [firstname, setFirstname] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !name || !firstname || !password) {
      setError('Veuillez remplir tous les champs');
      return;
    }
    setError('');
    setLoading(true);

    try {
      const token = await registerUser({ email, name, firstname, password });
      login(token);
      navigate('/todos');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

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
          <h1 className="text-4xl font-semibold text-gray-800">📅 Inscription 📅</h1>
        </header>

        <main className="flex-1 flex justify-center items-center p-8">
          <div className="bg-white p-12 rounded-lg shadow-lg w-full max-w-md border border-gray-300">
            {error && (
              <div className="mb-6 text-red-600 text-center text-sm font-medium">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label className="block mb-2 text-gray-800 font-medium text-sm">
                  Nom
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Votre nom"
                  className="w-full p-3 border-2 border-gray-300 rounded-md text-base transition-all focus:outline-none focus:border-sky-300 focus:shadow-lg"
                  disabled={loading}
                />
              </div>

              <div className="mb-6">
                <label className="block mb-2 text-gray-800 font-medium text-sm">
                  Prénom
                </label>
                <input
                  type="text"
                  value={firstname}
                  onChange={(e) => setFirstname(e.target.value)}
                  required
                  placeholder="Votre prénom"
                  className="w-full p-3 border-2 border-gray-300 rounded-md text-base transition-all focus:outline-none focus:border-sky-300 focus:shadow-lg"
                  disabled={loading}
                />
              </div>

              <div className="mb-6">
                <label className="block mb-2 text-gray-800 font-medium text-sm">
                  Email Adresse
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="votre@email.com"
                  className="w-full p-3 border-2 border-gray-300 rounded-md text-base transition-all focus:outline-none focus:border-sky-300 focus:shadow-lg"
                  disabled={loading}
                />
              </div>

              <div className="mb-6">
                <label className="block mb-2 text-gray-800 font-medium text-sm">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="w-full p-3 border-2 border-gray-300 rounded-md text-base transition-all focus:outline-none focus:border-sky-300 focus:shadow-lg"
                  disabled={loading}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-4 p-4 bg-white text-gray-800 border-2 border-gray-800 rounded-md text-base font-semibold transition-all 
                  hover:bg-sky-300 hover:text-white hover:border-sky-300 hover:-translate-y-1 hover:shadow-lg 
                  active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? 'Création...' : 'Create my account'}
              </button>
            </form>
          </div>
        </main>

        <footer className="bg-white border-t-2 border-gray-200 p-6 text-center">
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="bg-transparent border-none text-gray-600 text-sm cursor-pointer p-2 transition-colors hover:text-sky-300"
          >
            Already have an account? Log in
          </button>
        </footer>
      </div>
    </div>
  );
};

export default RegisterPage;