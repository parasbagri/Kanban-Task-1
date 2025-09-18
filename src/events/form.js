import { qs } from '../utils/dom.js';
import { createTask } from '../state/tasks.js';
import { renderBoard } from '../ui/render.js';

export const wireForm = () => {
  const form = qs('#task-form');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const title = String(formData.get('title') || '').trim();
    const description = String(formData.get('description') || '').trim();
    const column = String(formData.get('column') || 'todo');
    if (!title) return;
    createTask({ title, description, columnId: column });
    form.reset();
    renderBoard();
  });
};
