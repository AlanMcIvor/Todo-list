import { useEffect, useState } from "react";

import NewTodo from "./components/NewTodo";
import TodoList from "./components/TodoList";

function App() {

  // initialize state from localStorage
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");
    return savedTodos ? JSON.parse(savedTodos) : []
  });

  // sync with localstorage automatically whenever todos array changes
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
    console.log("Saved updated todos to storage", todos);
  }, [todos])

  // add a new todo to the list with a random id of three numbers
  const addTodo = (textTask) => {
    const newTodoItem = {
      id: Math.floor(100 + Math.random() * 900),
      text: textTask,
      complete: false,
    };

    setTodos([...todos, newTodoItem])
    console.log(todos)   
  }

  // delete todo 
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  // complete todo
const toggleComplete = (id) => {
  setTodos(todos.map(todo => 
    todo.id === id ? { ...todo, complete: !todo.complete } : todo
  ));
}
  return (
    <div className="wrapper font-mono bg-slate-950 h-screen w-screen text-sky-50 m-auto ">
      <div className="header font-playfair flex flex-col items-center justify-center pt-5">
        <p className="text-sky-300">- Daily Tasks -</p>
        <h1 className="text-3xl">Todo List</h1>
      </div>

      <NewTodo onAddTodo={addTodo}/>
      <TodoList todos={todos} onDelete={deleteTodo} onToggleComplete={toggleComplete}/>


    </div >
  )
}

export default App;