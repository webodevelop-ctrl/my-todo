# my-todo

A small Node.js script that prints an in-memory task list. It uses ES modules and has no dependencies.

## Usage

```sh
npm start
```

Output:

```
My tasks:
1. [ ] Buy groceries
3. [ ] Call the dentist
2. [x] Write the README
Remaining: 2
```

## Tasks

Tasks live in the `tasks` array in `index.js`. Each one has:

- `id`: unique number
- `title`: what to do
- `done`: `true` if completed

Nothing is saved to disk; edit the array to change the list.
