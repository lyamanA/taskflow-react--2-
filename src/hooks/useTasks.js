import { useState, useCallback } from 'react';
import { TaskManager } from '../classes/Task.js';

const manager = TaskManager.getInstance();

/**
 * Central hook — wraps TaskManager and forces re-render on every mutation.
 * All components that need task data should use this hook.
 */
export function useTasks() {
  const [, forceUpdate] = useState(0);
  const rerender = useCallback(() => forceUpdate(n => n + 1), []);

  const addTask = useCallback((title, description) => {
    const task = manager.add(title, description);
    rerender();
    return task;
  }, [rerender]);

  const removeTask = useCallback((id) => {
    manager.remove(id);
    rerender();
  }, [rerender]);

  const updateTask = useCallback((id, title, description) => {
    const task = manager.updateTask(id, title, description);
    rerender();
    return task;
  }, [rerender]);

  const toggleDone = useCallback((id) => {
    manager.toggleDone(id);
    rerender();
  }, [rerender]);

  return { manager, addTask, removeTask, updateTask, toggleDone };
}
