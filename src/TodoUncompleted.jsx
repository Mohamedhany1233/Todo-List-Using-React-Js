// Imports
import Todo from "./Todo";

// Contexts
import { useContext } from "react";
import { TasksContext } from "./Contexts/TasksContext";

export default function TodoUncompleted() {
  let tasks = useContext(TasksContext);
  let TasksOfArray = tasks.tasksArray;

  let allTasks = TasksOfArray.map((task) => {
    if (!task.completed) {
      return <Todo task={task} key={task.id} />;
    }
  });
  return (
    <div
      className={`overflow-y-scroll overflow-x-hidden ${
        TasksOfArray.length > 0 ? "h-[26em]" : ""
      } mb-6`}
    >
      {allTasks}
    </div>
  );
}
