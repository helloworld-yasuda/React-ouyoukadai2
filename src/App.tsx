import "./App.css";
import Lane from "./Lane";
import { useState } from "react";
import type { Task } from "./types";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [nextId, setNextId] = useState(1);

  const todoList = tasks.filter((task) => task.status === "todo");
  const inProgressList = tasks.filter((task) => task.status === "progress");
  const doneList = tasks.filter((task) => task.status === "done");

  return (
    <div className="layout">
      <h1>TODO List</h1>
      <div className="TodoContainer">
        <Lane
          title="Todo"
          count={todoList.length}
          isbtn={true}
          list={todoList}
          tasks={tasks}
          setTasks={setTasks}
          nextId={nextId}
          setNextId={setNextId}
        />
        <Lane
          title="In Progress"
          count={inProgressList.length}
          list={inProgressList}
          tasks={tasks}
          setTasks={setTasks}
          nextId={nextId}
          setNextId={setNextId}
        />
        <Lane
          title="Done"
          count={doneList.length}
          list={doneList}
          tasks={tasks}
          setTasks={setTasks}
          nextId={nextId}
          setNextId={setNextId}
        />
      </div>
    </div>
  );
}

export default App;
