export const tasks = [
  { id: 1, title: 'Buy groceries', done: false },
  { id: 2, title: 'Write the README', done: true },
  { id: 3, title: 'Call the dentist', done: false },
];

function formatTask({ id, title, done }) {
  return `${id}. [${done ? 'x' : ' '}] ${title}`;
}

export function deleteTask(id) {
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return false;
  tasks.splice(index, 1);
  return true;
}

function printTasks() {
  const todo = tasks.filter((task) => !task.done);
  const done = tasks.filter((task) => task.done);

  console.log('My tasks:');
  for (const task of [...todo, ...done]) {
    console.log(formatTask(task));
  }

  console.log(`Remaining: ${todo.length}`);
}

// Print only when run directly, not when imported (e.g. by the tests).
if (import.meta.main) {
  printTasks();
}
