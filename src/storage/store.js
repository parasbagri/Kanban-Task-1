const STORAGE_KEY = 'kanban_state_v1';

const defaultState = () => ({
  columns: [
    { id: 'todo', title: 'To Do', taskIds: [] },
    { id: 'inprogress', title: 'In Progress', taskIds: [] },
    { id: 'done', title: 'Done', taskIds: [] }
  ],
  tasks: {}
});

export const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return defaultState();
    if (!Array.isArray(parsed.columns) || !parsed.tasks) return defaultState();
    return parsed;
  } catch {
    return defaultState();
  }
};

export const saveState = (state) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const resetState = () => {
  const state = defaultState();
  saveState(state);
  return state;
};

export const getDefaultState = defaultState;
