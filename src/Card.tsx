import type { Task } from "./types";
type Cardprops = {
  task: Task;
  onDelate: (id: number) => void;
  onTextChange: (id: number, text: string) => void;
  onMoveRight: (id: number) => void;
  onMoveLeft: (id: number) => void;
};

const Card = ({
  task,
  onDelate,
  onTextChange,
  onMoveRight,
  onMoveLeft,
}: Cardprops) => {
  return (
    <div className="cardContainer">
      <button className="delateBtn" onClick={() => onDelate(task.id)}>
        ✖️
      </button>
      <input
        className="taskText"
        value={task.text}
        onChange={(e) => onTextChange(task.id, e.target.value)}
      />{" "}
      <div className="direction">
        <button
          className="leftBtn"
          onClick={() => onMoveLeft(task.id)}
          disabled={task.status === "todo"}
        >
          ←
        </button>
        <button
          className="rightBtn"
          onClick={() => onMoveRight(task.id)}
          disabled={task.status === "done"}
        >
          →
        </button>
      </div>
    </div>
  );
};

export default Card;
