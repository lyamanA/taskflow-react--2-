import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TaskManager } from '../classes/Task.js';

export default function Nav() {
  // состояние для количества задач
  const [count, setCount] = useState(0);

  useEffect(() => {
    // Функция, которая обновляет счетчик
    const updateCount = () => {
      const tasks = TaskManager.getInstance().getAll();
      setCount(tasks.length);
    };

    // Обновляем первый раз при загрузке
    updateCount();

    // "таймер" для проверки изменений
    // В идеале TaskManager должен сообщать об изменениях, 
    // но для начала можно просто проверять каждые полсекунды
    const interval = setInterval(updateCount, 500);

    // Убираем таймер, когда компонент удаляется
    return () => clearInterval(interval);
  }, []);

  return (
    <nav>
      <Link to="/" className="logo">
        Task<span>Flow</span>
      </Link>
      <span className="badge badge-pending">{count} задач</span>
    </nav>
  );
}
