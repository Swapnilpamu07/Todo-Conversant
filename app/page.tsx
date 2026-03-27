"use client";
import { useState ,useEffect} from "react"
import "./globals.css";

export default function Home(){
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<string[]>([]);
  useEffect(() => {
    const storedTodos = Object.values(localStorage);
    setTodos(storedTodos as string[]);
  }, []);
  const add=()=>{
    const updatedTodos = [...todos, task];
    setTodos(updatedTodos);
    setTask("");
    localStorage.setItem(`${localStorage.length}`,task);
  }
  const deleteTodo = (index: number) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
    localStorage.setItem("todos", JSON.stringify(newTodos));
  };


return(
  <main>
    <h1>Todo List</h1>
    <input type="text" className="input" value={task} onChange={(e) => setTask(e.target.value)} />
    <button onClick={add}>add</button>
      <ul className="list">
        {todos.map((t, index) => (
          <li key={index}>
            {t}
            <button onClick={() => deleteTodo(index)}>delete</button>
          </li>
        ))}
      </ul>
  </main>
)};