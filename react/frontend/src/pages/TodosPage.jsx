import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchUserTodos } from '../services/api';
import { logout } from '../utils/auth';

const TodosPage = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const data = await fetchUserTodos();
        setTodos(data);
      } catch (err) {
        if (err.message.includes('Unauthorized')) {
          logout();
          navigate('/login');
        } else {
          setError(err.message || 'Impossible de charger les tâches');
        }
      } finally {
        setLoading(false);
      }
    };

    loadTodos();
  }, [navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'done': return 'bg-green-100 text-green-800';
      case 'in progress': return 'bg-yellow-100 text-yellow-800';
      case 'todo': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status) => {
    return status === 'not started' ? 'Non commencée' :
           status === 'todo' ? 'À faire' :
           status === 'in progress' ? 'En cours' : 'Terminée';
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
          <h1 className="text-4xl font-semibold text-gray-800">📅 Mes Tâches 📅</h1>
        </header>

        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            {error && (
              <div className="mb-6 p-4 bg-red-100 text-red-700 rounded-md text-center">
                {error}
              </div>
            )}

            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="text-xl text-gray-600">Chargement...</div>
              </div>
            ) : (
              <div className="space-y-6">
                {todos.length === 0 ? (
                  <div className="text-center py-12 text-gray-600 text-lg">
                    Aucune tâche pour le moment. 🎉
                  </div>
                ) : (
                  todos.map(todo => (
                    <div
                      key={todo.id}
                      className="bg-white p-6 rounded-lg shadow border border-gray-300"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">{todo.title}</h3>
                          <p className="text-gray-600 mt-2">{todo.description}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(todo.status)}`}>
                          {getStatusLabel(todo.status)}
                        </span>
                      </div>
                      <div className="mt-4 text-sm text-gray-500">
                        Échéance : {new Date(todo.due_time).toLocaleString('fr-FR')}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            <div className="mt-12 flex justify-center gap-6">
              <button
                onClick={() => navigate('/calendar')}
                className="px-8 py-3 bg-white text-gray-800 border-2 border-gray-800 rounded-md text-base font-semibold transition-all hover:bg-sky-300 hover:text-white hover:border-sky-300"
              >
                📅 Voir le calendrier
              </button>
              <button
                onClick={handleLogout}
                className="px-8 py-3 bg-white text-gray-800 border-2 border-gray-800 rounded-md text-base font-semibold transition-all hover:bg-sky-300 hover:text-white hover:border-sky-300"
              >
                Se déconnecter
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default TodosPage;