import Card from "./Card";
import type { Task } from "./types";

type Props = {
  title: string;
  count?: number;
  isBtn?: boolean;
  list: Task[];
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  nextId: number;
  setNextId: React.Dispatch<React.SetStateAction<number>>;
};

const Lane = ({
  title,
  count,
  isBtn,
  list,
  tasks,
  setTasks,
  nextId,
  setNextId,
}: Props) => {
  const addTodo = () => {
    const newTodo: Task = {
      id: nextId,
      text: `やること${nextId}`,
      status: "todo",
    };

    setTasks([...tasks, newTodo]);
    setNextId(nextId + 1);
  };

  return (
    <div className="processContainer">
      <h3 className="titleName">
        {title}({count})
      </h3>
      <div className="TodoList">
        {list.map((task) => (
          <Card key={task.id} task={task} tasks={tasks} setTasks={setTasks} />
        ))}
        {isBtn && (
          <button className="addBtn" onClick={addTodo}>
            +
          </button>
        )}
      </div>
    </div>
  );
};

export default Lane;
