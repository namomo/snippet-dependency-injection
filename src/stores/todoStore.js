import create from 'zustand';

export const createTodoStore = (todoApi) =>
  create((set, get) => ({
    todos: [],
    loading: false,
    error: null,

    fetchTodos: async () => {
      set({ loading: true, error: null });
      try {
        const data = await todoApi.getTodos();
        set({ todos: data, loading: false });
      } catch (e) {
        set({ error: e.message, loading: false });
      }
    },

    addTodo: async (text) => {
      try {
        const newTodo = await todoApi.addTodo({ text });
        set((state) => ({ todos: [...state.todos, newTodo] }));
      } catch (e) {
        set({ error: e.message });
      }
    },

    deleteTodo: async (id) => {
      try {
        await todoApi.deleteTodo(id);
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        }));
      } catch (e) {
        set({ error: e.message });
      }
    },
  }));