import { loadState, saveState } from './storage/store.js';
import { renderBoard } from './ui/render.js';
import { wireForm } from './events/form.js';
import { wireDragAndDrop } from './dnd/dragdrop.js';

// Ensure state exists in storage on first load
saveState(loadState());

// Initial render
renderBoard();

// Wire interactions
wireForm();
wireDragAndDrop();

// Dev helpers
window.Kanban = {
  rerender: renderBoard
};
