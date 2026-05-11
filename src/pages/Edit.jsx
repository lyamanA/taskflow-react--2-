import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTasks } from '../hooks/useTasks.js';
import TaskForm from '../components/TaskForm.jsx';
import NotFound from './NotFound.jsx';

export default function Edit() {
  const [params]   = useSearchParams();
  const navigate   = useNavigate();
  const { manager, updateTask } = useTasks();

  const id   = params.get('id');
  const task = id ? manager.getById(id) : null;

  if (!task) return <NotFound />;

  function handleSave(title, description) {
    updateTask(id, title, description);
    navigate('/');
  }

  return (
    <div className="container">

      <div className="page-title">
        Редактирование <span className="tag">Edit</span>
      </div>

      <button
        className="btn btn-ghost"
        style={{ marginBottom: '1.5rem' }}
        onClick={() => navigate('/')}
      >
        ← Назад
      </button>

      <TaskForm
        initialTitle={task.title}
        initialDescription={task.description}
        submitLabel="Сохранить"
        onSubmit={handleSave}
      />

    </div>
  );
}
