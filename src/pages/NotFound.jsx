import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="not-found">
        <div className="code">404</div>
        <p>Страница не найдена или задача с таким ID не существует.</p>
        <button className="btn btn-ghost" onClick={() => navigate('/')}>
          ← На главную
        </button>
      </div>
    </div>
  );
}
