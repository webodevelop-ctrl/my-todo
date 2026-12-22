import assert from 'node:assert/strict';
import { beforeEach, test } from 'node:test';

import { deleteTask, tasks } from './index.js';

beforeEach(() => {
  tasks.splice(
    0,
    tasks.length,
    { id: 1, title: 'First', done: false },
    { id: 2, title: 'Second', done: true },
    { id: 3, title: 'Third', done: false },
  );
});

test('deleteTask removes the task with the given id and returns true', () => {
  assert.equal(deleteTask(2), true);
  assert.deepEqual(tasks, [
    { id: 1, title: 'First', done: false },
    { id: 3, title: 'Third', done: false },
  ]);
});

test('deleteTask returns false and leaves the list unchanged when no task has the id', () => {
  const before = structuredClone(tasks);
  assert.equal(deleteTask(99), false);
  assert.deepEqual(tasks, before);
});
