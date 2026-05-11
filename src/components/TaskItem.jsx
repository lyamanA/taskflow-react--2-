import { useNavigate } from 'react-router-dom';

export default function TaskItem({ task, onToggle, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className={`task-item${task.done ? ' done' : ''}`}>

      <label className="checkbox-wrap">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => onToggle(task.id)}
        />
      </label>

      <span
        className="task-title"
        onClick={() => navigate(`/details?id=${task.id}`)}
      >
        {task.title}
      </span>

      <span className={`badge ${task.done ? 'badge-done' : 'badge-pending'}`}>
        {task.done ? 'done' : 'todo'}
      </span>

      <div className="task-actions">
        <button
          className="btn btn-ghost btn-sm"
          onClick={() => navigate(`/edit?id=${task.id}`)}
        >
          ✏
        </button>
        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(task.id)}
        >
          ✕
        </button>
      </div>

    </div>
  );
}
