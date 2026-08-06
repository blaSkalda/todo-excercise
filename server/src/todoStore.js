// In-memory TODO storage.
//
// TODO: implement the functions below. Each todo should look like:
//   { id: string, text: string, completed: boolean }

let todos = [];

const getAll = () => {
  // TODO: return all todos
};

const add = (text) => {
  // TODO: create a todo with a unique id and completed: false, store it, and return it
};

const setCompleted = (id, completed) => {
  // TODO: find the todo by id, update its completed flag, and return it
  // return null/undefined if no todo matches the id
};

module.exports = { getAll, add, setCompleted };
