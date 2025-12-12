// Imports
import Todo from "./Todo";

// Hooks
import { useContext } from "react";
import { TasksContext } from "./Contexts/TasksContext";

export default function TodoCompleted() {
  let tasks = useContext(TasksContext);
  let TasksOfArray = tasks.tasksArray;

  let allTasks = TasksOfArray.map((task) => {
    return <Todo key={task.id} task={task} />;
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
