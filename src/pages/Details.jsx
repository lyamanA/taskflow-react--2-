import { useNavigate, useSearchParams } from 'react-router-dom';
import { TaskManager } from '../classes/Task.js';
import NotFound from './NotFound.jsx';

export default function Details() {
  const [params] = useSearchParams();
  const navigate = useNavigate();

  const id   = params.get('id');
  const task = id ? TaskManager.getInstance().getById(id) : null;

  if (!task) return <NotFound />;

  const rows = [
    ['id',       <span className="mono">{task.id}</span>],
    ['Название', task.title],
    ['Описание', task.description],
    ['Создана',  <span className="mono">{task.createdAt}</span>],
    ['Статус',   task.done
      ? <span className="badge badge-done">✓ Выполнена</span>
      : <span className="badge badge-pending">○ В процессе</span>
    ],
  ];

  return (
    <div className="container">

      <div className="page-title">
        Подробности <span className="tag">Details</span>
      </div>

      <button
        className="btn btn-ghost"
        style={{ marginBottom: '1.5rem' }}
        onClick={() => navigate('/')}
      >
        ← Назад
      </button>

      <div className="detail-grid">
        {rows.map(([key, val]) => (
          <div key={key} className="detail-row">
            <div className="detail-key">{key}</div>
            <div className="detail-val">{val}</div>
          </div>
        ))}
      </div>

    </div>
  );
}
