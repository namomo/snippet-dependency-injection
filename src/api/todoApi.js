export const todoApi = {
  getTodos: async () => {
    const res = await fetch('/api/todos');
    if (!res.ok) throw new Error('Failed to fetch todos');
    return res.json();
  },

  addTodo: async (todo) => {
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer your_token_here', // 예시: 토큰 포함
      },
      body: JSON.stringify(todo),
    });
    if (!res.ok) throw new Error('Failed to add todo');
    return res.json();
  },

  deleteTodo: async (id) => {
    const res = await fetch(`/api/todos/${id}`, {
      method: 'DELETE',
      headers: {
        Authorization: 'Bearer your_token_here',
      },
    });
    if (!res.ok) throw new Error('Failed to delete todo');
    return { id };
  },
};