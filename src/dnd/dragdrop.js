import { qs, qsa, on } from '../utils/dom.js';
import { moveTask } from '../state/tasks.js';
import { renderBoard } from '../ui/render.js';

const DRAGGING_CLASS = 'dragging';
const DROP_TARGET_CLASS = 'drop-target';

const getColumnBody = (el) => el.closest('.column')?.querySelector('.column-body');

const findDropIndex = (container, clientY) => {
  const cards = qsa('.card:not(.' + DRAGGING_CLASS + ')', container);
  let nearest = { offset: Number.NEGATIVE_INFINITY, index: cards.length };
  cards.forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    const offset = clientY - rect.top - rect.height / 2;
    if (offset < 0 && offset > nearest.offset) {
      nearest = { offset, index };
    }
  });
  return nearest.index;
};

export const wireDragAndDrop = () => {
  const board = qs('#board');
  if (!board) return;

  on(board, 'dragstart', '.card', (e) => {
    const card = e.delegateTarget;
    card.classList.add(DRAGGING_CLASS);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', card.dataset.taskId);
  });

  on(board, 'dragend', '.card', (e) => {
    e.delegateTarget.classList.remove(DRAGGING_CLASS);
    qsa('.' + DROP_TARGET_CLASS, board).forEach(el => el.classList.remove(DROP_TARGET_CLASS));
  });

  on(board, 'dragover', '.column-body', (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    const container = e.currentTarget || e.delegateTarget || e.target;
    const body = container.classList.contains('column-body') ? container : getColumnBody(container);
    if (!body) return;
    body.classList.add(DROP_TARGET_CLASS);
  });

  on(board, 'dragleave', '.column-body', (e) => {
    const container = e.currentTarget || e.delegateTarget || e.target;
    const body = container.classList.contains('column-body') ? container : getColumnBody(container);
    if (!body) return;
    body.classList.remove(DROP_TARGET_CLASS);
  });

  on(board, 'drop', '.column-body', (e) => {
    e.preventDefault();
    const body = e.delegateTarget;
    body.classList.remove(DROP_TARGET_CLASS);

    const taskId = e.dataTransfer.getData('text/plain');
    const toColumnId = body.closest('.column').dataset.columnId;
    const index = findDropIndex(body, e.clientY);

    moveTask(taskId, toColumnId, index);
    renderBoard();
  });
};
