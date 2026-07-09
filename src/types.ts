export type Status = "todo" | "progress" | "done";

export type Task = {
  id?: number;
  text: string;
  status: Status;
};
