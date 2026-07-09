import "./App.css";
import Lane from "./Lane";
import { useState } from "react";
import type { Task } from "./types";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [nextId, setNextId] = useState(1);

  // カードを追加する関数
  const addTodo = () => {
    const newTodo: Task = {
      id: nextId,
      text: `やること${nextId}`,
      status: "todo",
    };

    setTasks([...tasks, newTodo]);
    setNextId(nextId + 1);
  };

  // カードを削除する関数
  const cancelTodo = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const updateTaskText = (id: number, text: string) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, text } : task)));
  };

  const todoList = tasks.filter((task) => task.status === "todo");
  const inProgressList = tasks.filter((task) => task.status === "progress");
  const doneList = tasks.filter((task) => task.status === "done");

  const moveRight = (id: number) => {
    setTasks(
      tasks.map((task) => {
        if (task.id !== id) {
          return task;
        }
        if (task.status === "todo") {
          return {
            ...task,
            status: "progress",
          };
        }
        if (task.status === "progress") {
          return {
            ...task,
            status: "done",
          };
        }
        return task;
      }),
    );
  };

  const moveLeft = (id: number) => {
    setTasks(
      tasks.map((task) => {
        if (task.id !== id) {
          return task;
        }
        if (task.status === "progress") {
          return {
            ...task,
            status: "todo",
          };
        }
        if (task.status === "done") {
          return {
            ...task,
            status: "progress",
          };
        }
        return task;
      }),
    );
  };

  return (
    <div className="layout">
      <h1>TODO List</h1>
      <div className="TodoContainer">
        <Lane
          title={"Todo"}
          count={todoList.length}
          isbtn={true}
          list={todoList}
          onAdd={addTodo}
          onDelate={cancelTodo}
          onTextChange={updateTaskText}
          onMoveright={moveRight}
          onMoveLeft={moveLeft}
        />
        <Lane
          title={"In Progress"}
          count={inProgressList.length}
          list={inProgressList}
          onDelate={cancelTodo}
          onTextChange={updateTaskText}
          onMoveright={moveRight}
          onMoveLeft={moveLeft}
        />
        <Lane
          title={"Done"}
          count={doneList.length}
          list={doneList}
          onDelate={cancelTodo}
          onTextChange={updateTaskText}
          onMoveright={moveRight}
          onMoveLeft={moveLeft}
        />
      </div>
    </div>
  );
}

export default App;
