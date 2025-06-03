let mockTodos = [
  { id: 1, text: 'Mock Todo 1' },
  { id: 2, text: 'Mock Todo 2' },
];

export const mockTodoApi = {
  getTodos: async () => mockTodos,

  addTodo: async (todo) => {
    const newTodo = { id: Date.now(), ...todo };
    mockTodos.push(newTodo);
    return newTodo;
  },

  deleteTodo: async (id) => {
    mockTodos = mockTodos.filter((t) => t.id !== id);
    return { id };
  },
};
