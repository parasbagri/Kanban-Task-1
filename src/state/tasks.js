import { generateId } from '../utils/id.js';
import { loadState, saveState, getDefaultState } from '../storage/store.js';

let state = loadState();

export const getState = () => state;
export const setState = (next) => { state = next; saveState(state); return state; };

export const findColumn = (columnId) => state.columns.find(c => c.id === columnId);

export const createTask = ({ title, description = '', columnId = 'todo' }) => {
  const id = generateId();
  const task = { id, title, description };
  const column = findColumn(columnId) || findColumn('todo');
  state.tasks[id] = task;
  column.taskIds.push(id);
  saveState(state);
  return task;
};

export const updateTask = (id, updates) => {
  if (!state.tasks[id]) return null;
  state.tasks[id] = { ...state.tasks[id], ...updates };
  saveState(state);
  return state.tasks[id];
};

export const deleteTask = (id) => {
  if (!state.tasks[id]) return false;
  state.columns.forEach(c => { c.taskIds = c.taskIds.filter(tid => tid !== id); });
  delete state.tasks[id];
  saveState(state);
  return true;
};

export const moveTask = (id, toColumnId, toIndex = undefined) => {
  const fromColumn = state.columns.find(c => c.taskIds.includes(id));
  const toColumn = findColumn(toColumnId) || fromColumn;
  if (!fromColumn || !toColumn) return false;

  fromColumn.taskIds = fromColumn.taskIds.filter(tid => tid !== id);
  if (toIndex === undefined || toIndex < 0 || toIndex > toColumn.taskIds.length) {
    toColumn.taskIds.push(id);
  } else {
    toColumn.taskIds.splice(toIndex, 0, id);
  }
  saveState(state);
  return true;
};

export const resetBoard = () => { state = getDefaultState(); saveState(state); return state; };
