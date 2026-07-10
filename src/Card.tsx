import type { Task } from "./types";
type Props = {
  task: Task;
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
};
const Card = ({ task, tasks, setTasks }: Props) => {
  // カードを削除する関数
  const deleteCard = () => {
    setTasks(tasks.filter((item) => item.id !== task.id));
  };

  // カードを右に移動する関数
  const moveRight = () => {
    setTasks(
      tasks.map((item) => {
        if (item.id !== task.id) {
          return item;
        }
        if (item.status === "todo") {
          return {
            ...item,
            status: "progress",
          };
        }
        if (item.status === "progress") {
          return {
            ...item,
            status: "done",
          };
        }
        return item;
      }),
    );
  };

  // カードを左に移動する関数
  const moveLeft = () => {
    setTasks(
      tasks.map((item) => {
        if (item.id !== task.id) {
          return item;
        }
        if (item.status === "done") {
          return {
            ...item,
            status: "progress",
          };
        }
        if (item.status === "progress") {
          return {
            ...item,
            status: "todo",
          };
        }
        return item;
      }),
    );
  };

  // テキストを更新する関数
  const textChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTasks(
      tasks.map((item) =>
        item.id === task.id
          ? {
              ...item,
              text: e.target.value,
            }
          : item,
      ),
    );
  };

  return (
    <div className="cardContainer">
      <button className="deleteBtn" onClick={deleteCard}>
        ✖️
      </button>
      <input className="taskText" value={task.text} onChange={textChange} />{" "}
      <div className="direction">
        <button
          className="leftBtn"
          onClick={moveLeft}
          disabled={task.status === "todo"}
        >
          ←
        </button>
        <button
          className="rightBtn"
          onClick={moveRight}
          disabled={task.status === "done"}
        >
          →
        </button>
      </div>
    </div>
  );
};

export default Card;
