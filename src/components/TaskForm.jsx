import { useState } from 'react';
import { Task } from '../classes/Task.js';

/**
 * @param {{ initialTitle?: string, initialDescription?: string, onSubmit: Function, submitLabel: string }} props
 */
export default function TaskForm({ initialTitle = '', initialDescription = '', onSubmit, submitLabel }) {
  const [title, setTitle]       = useState(initialTitle);
  const [description, setDesc]  = useState(initialDescription);
  const [titleErr, setTitleErr] = useState('');
  const [descErr, setDescErr]   = useState('');
  const [globalErr, setGlobalErr] = useState('');

  function validate() {
    const tErr = Task.validateTitle(title);
    const dErr = Task.validateDescription(description, title);
    setTitleErr(tErr || '');
    setDescErr(dErr  || '');
    return !tErr && !dErr;
  }

  function handleSubmit() {
    if (!validate()) return;
    try {
      onSubmit(title, description);
    } catch (e) {
      setGlobalErr(e.message);
    }
  }

  return (
    <div className="card">

      <div className="form-group">
        <label>Название</label>
        <input
          type="text"
          className={titleErr ? 'error' : ''}
          value={title}
          onChange={e => { setTitle(e.target.value); setTitleErr(''); }}
          placeholder="Минимум два слова"
        />
        {titleErr && <div className="error-msg">{titleErr}</div>}
      </div>

      <div className="form-group">
        <label>Описание</label>
        <textarea
          className={descErr ? 'error' : ''}
          rows={3}
          value={description}
          onChange={e => { setDesc(e.target.value); setDescErr(''); }}
          placeholder="Подробное описание задачи"
        />
        {descErr && <div className="error-msg">{descErr}</div>}
      </div>

      {globalErr && <div className="error-msg" style={{ marginBottom: '.75rem' }}>{globalErr}</div>}

      <button className="btn btn-primary" onClick={handleSubmit}>
        {submitLabel}
      </button>

    </div>
  );
}
