// import { createTodoStore } from '../src/stores/todoStore';

// test('fetchTodos sets state with data', async () => {
//   const mockApi = {
//     getTodos: async () => [
//       { id: 1, text: 'Test Todo' },
//       { id: 2, text: 'Another Todo' },
//     ],
//   };

//   const store = createTodoStore(mockApi);
//   const { fetchTodos } = store.getState();

//   await fetchTodos();

//   const state = store.getState();
//   expect(state.todos.length).toBe(2);
//   expect(state.todos[0].text).toBe('Test Todo');
//   expect(state.loading).toBe(false);
// });