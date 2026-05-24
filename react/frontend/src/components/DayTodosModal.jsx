import { useState } from 'react';

const DayTodosModal = ({ date, todos, onClose, onAddTodo, onDeleteTodo }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [adding, setAdding] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !description) {
      setError('Veuillez remplir tous les champs');
      return;
    }
    setError('');
    setAdding(true);
    try {
      const due_time = date.toISOString().split('T')[0] + 'T12:00:00';
      await onAddTodo(title, description, due_time);
      setTitle('');
      setDescription('');
    } catch (err) {
      setError(err.message || 'Erreur lors de la création');
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">
            Tâches du {date.toLocaleDateString('fr-FR')}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl"
          >
            ✕
          </button>
        </div>

        {todos.length === 0 ? (
          <p className="text-gray-500 text-center py-4">Aucune tâche ce jour.</p>
        ) : (
          <div className="space-y-3 mb-6">
            {todos.map(todo => (
              <div key={todo.id} className="flex justify-between items-start p-3 bg-gray-50 rounded-lg">
                <div>
                  <h3 className="font-semibold text-gray-800">{todo.title}</h3>
                  <p className="text-sm text-gray-600">{todo.description}</p>
                  <span className={`text-xs px-2 py-1 rounded-full mt-1 inline-block ${
                    todo.status === 'done' ? 'bg-green-100 text-green-800' :
                    todo.status === 'in progress' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {todo.status}
                  </span>
                </div>
                <button
                  onClick={() => onDeleteTodo(todo.id)}
                  className="text-red-500 hover:text-red-700 font-bold text-lg"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Titre de la tâche"
            className="w-full p-2 border border-gray-300 rounded mb-2"
            disabled={adding}
            required
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            rows="2"
            className="w-full p-2 border border-gray-300 rounded mb-3"
            disabled={adding}
            required
          />
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={adding}
              className="flex-1 bg-sky-500 text-white py-2 rounded font-medium hover:bg-sky-600 transition"
            >
              {adding ? 'Ajout...' : 'Ajouter'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-100"
            >
              Fermer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DayTodosModal;
