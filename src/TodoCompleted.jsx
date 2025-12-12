// Imports
import Todo from "./Todo";

// Hooks
import { useContext } from "react";
import { TasksContext } from "./Contexts/TasksContext";

export default function TodoCompleted() {
  let tasks = useContext(TasksContext);
  let TasksOfArray = tasks.tasksArray;

  const completedTasks = TasksOfArray.filter((task) => task.completed).length;

  let allTasks = TasksOfArray.map((task) => {
    if (task.completed) {
      return <Todo key={task.id} task={task} />;
    }
  });
  return (
    <div
      className={`overflow-y-scroll overflow-x-hidden ${
        completedTasks > 0 ? "h-[26em]" : ""
      } mb-6`}
    >
      {allTasks}
    </div>
  );
}
