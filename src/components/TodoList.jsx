import { useEffect, useState } from 'react';
import { createTodoStore } from '../stores/todoStore';
import { todoApi } from '../api/todoApi';
// import { mockTodoApi } from '../api/mockTodoApi'; // ← 개발 중 사용 가능

const todoStore = createTodoStore(todoApi);

export const TodoList = () => {
  const { todos, loading, error, fetchTodos, addTodo, deleteTodo } = todoStore();
  const [text, setText] = useState('');

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAdd = () => {
    if (text.trim()) {
      addTodo(text);
      setText('');
    }
  };

  const handleDelete = (id) => deleteTodo(id);

  return (
    <div>
      {loading && <p>로딩 중...</p>}
      {error && <p>에러: {error}</p>}
      <input value={text} onChange={(e) => setText(e.target.value)} placeholder="할 일 입력" />
      <button onClick={handleAdd}>추가</button>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => handleDelete(todo.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
};