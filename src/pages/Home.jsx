import { useState } from 'react';
import { useTasks } from '../hooks/useTasks.js';
import TaskItem from '../components/TaskItem.jsx';
import TaskForm from '../components/TaskForm.jsx';

const FILTERS = [
  { value: 'all',       label: 'Все' },
  { value: 'done',      label: 'Сделанные' },
  { value: 'remaining', label: 'Несделанные' },
];

export default function Home() {
  const { manager, addTask, removeTask, toggleDone } = useTasks();

  const [showForm, setShowForm]   = useState(false);
  const [filter, setFilter]       = useState('all');
  const [sort, setSort]           = useState('date');

  // ── Compute visible tasks 
  let tasks;
  if (filter === 'done')           tasks = manager.filterDone();
  else if (filter === 'remaining') tasks = manager.filterRemaining();
  else                             tasks = manager.filterAll();

  tasks = sort === 'name' ? manager.sortByName(tasks) : manager.sortByDate(tasks);

  // ── Handlers 
  function handleAdd(title, description) {
    addTask(title, description);
    setShowForm(false);
  }

  return (
    <div className="container">

      {/* Title row */}
      <div className="row" style={{ marginBottom: '1.5rem', alignItems: 'center' }}>
        <div className="page-title" style={{ marginBottom: 0 }}>
          Задачи <span className="tag">Home</span>
        </div>
        <button
          className="btn btn-primary"
          style={{ marginLeft: 'auto' }}
          onClick={() => setShowForm(v => !v)}
        >
          + Добавить
        </button>
      </div>

      {/* Collapsible add form */}
      <div className={`add-form-wrap ${showForm ? 'expanded' : 'collapsed'}`}>
        <TaskForm
          submitLabel="Добавить задачу"
          onSubmit={handleAdd}
        />
        <div className="divider" />
      </div>

      {/* Controls bar */}
      <div className="controls-bar">
        <div className="filter-btns">
          {FILTERS.map(f => (
            <button
              key={f.value}
              className={`filter-btn${filter === f.value ? ' active' : ''}`}
              onClick={() => setFilter(f.value)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <select
          style={{ marginLeft: 'auto' }}
          value={sort}
          onChange={e => setSort(e.target.value)}
        >
          <option value="date">По дате</option>
          <option value="name">По названию</option>
        </select>
      </div>

      {/* Task list */}
      {tasks.length === 0
        ? <div className="empty">// нет задач</div>
        : tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleDone}
              onDelete={removeTask}
            />
          ))
      }

    </div>
  );
}
