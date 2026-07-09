import Card from "./Card";
import type { Task } from "./types";

type Laneprops = {
  title: string;
  count: number;
  isbtn?: boolean;
  list: Task[];
  onAdd?: () => void;
  onDelate: (count: number) => void;
  onTextChange: (id: number, text: string) => void;
  onMoveright: (id: number) => void;
  onMoveLeft: (id: number) => void;
};

const Lane = ({
  title,
  count,
  isbtn,
  list,
  onAdd,
  onDelate,
  onTextChange,
  onMoveright,
  onMoveLeft,
}: Laneprops) => {
  return (
    <div className="processContainer">
      <h3 className="titleName">
        {title}({count})
      </h3>
      <div className="TodoList">
        {list.map((task) => (
          <Card
            key={task.id}
            task={task}
            onDelate={onDelate}
            onTextChange={onTextChange}
            onMoveRight={onMoveright}
            onMoveLeft={onMoveLeft}
          />
        ))}
        {isbtn && (
          <button className="addBtn" onClick={onAdd}>
            +
          </button>
        )}
      </div>
    </div>
  );
};

export default Lane;
