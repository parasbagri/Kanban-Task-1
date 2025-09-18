import { qs, create } from '../utils/dom.js';
import { getState } from '../state/tasks.js';

const renderCard = (task) => {
  const card = create('div', { className: 'card', draggable: true });
  card.dataset.taskId = task.id;

  const title = create('p', { className: 'card-title', textContent: task.title });
  const desc = create('p', { className: 'card-desc', textContent: task.description || '' });

  card.appendChild(title);
  if (task.description) card.appendChild(desc);
  return card;
};

const renderColumn = (column, tasks) => {
  const col = create('section', { className: 'column' });
  col.dataset.columnId = column.id;

  const header = create('div', { className: 'column-header' });
  const title = create('span', { className: 'column-title', textContent: column.title });
  const count = create('span', { className: 'column-count', textContent: String(tasks.length) });
  header.appendChild(title);
  header.appendChild(count);

  const body = create('div', { className: 'column-body' });
  tasks.forEach(t => body.appendChild(renderCard(t)));

  col.appendChild(header);
  col.appendChild(body);
  return col;
};

export const renderBoard = () => {
  const board = qs('#board');
  if (!board) return;
  board.innerHTML = '';

  const state = getState();
  state.columns.forEach(col => {
    const tasks = col.taskIds.map(id => state.tasks[id]).filter(Boolean);
    board.appendChild(renderColumn(col, tasks));
  });
};
