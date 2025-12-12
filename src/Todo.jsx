// Material Ui Components
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import CheckIcon from "@mui/icons-material/Check";
import CreateOutlinedIcon from "@mui/icons-material/CreateOutlined";
import { Button } from "@mui/material";

// Contexts
import { useContext } from "react";
import { TasksContext } from "./Contexts/TasksContext";
import { showEditContainerContext } from "./Contexts/showEditContainerContext";

export default function Todo({ task }) {
  let tasks = useContext(TasksContext);
  const showEditContainer = useContext(showEditContainerContext);

  function deleteTask(taskId) {
    tasks.handleDel(taskId);
  }

  function setEditCurrentValue(value) {
    tasks.handleEdit({
      id: task.id,
      newTitle: value,
      desc: task.desc,
    });
    showEditContainer.setShowEditContainer("");
  }

  function taskCompleted(id) {
    tasks.handleCompletedTask(id);
  }

  return (
    <div
      id="TodoTask"
      className="w-full flex bg-indigo-900 text-white justify-between mb-5 rounded hover:py-5 hover:shadow-2xl px-3 duration-200"
    >
      <div className="icons flex items-center text-center gap-2">
        <Button
          sx={{
            bgcolor: "white",
            minWidth: "30px",
            minHeight: "45px",
            borderRadius: "999px",
            border: "solid 3px red",
          }}
          onClick={() => {
            deleteTask(task.id);
          }}
          className="icon"
        >
          <DeleteOutlineOutlinedIcon className="text-red-500" />
        </Button>
        <Button
          sx={{
            bgcolor: "white",
            minWidth: "30px",
            minHeight: "45px",
            borderRadius: "999px",
            border: "solid 3px #0048ff",
          }}
          onClick={() => {
            setEditCurrentValue(task.title);
          }}
          className="icon"
        >
          <CreateOutlinedIcon className="text-blue-500" />
        </Button>
        <Button
          sx={{
            bgcolor: task.completed ? "#07c277" : "white",
            minWidth: "45px",
            minHeight: "45px",
            borderRadius: "999px",
            border: task.completed ? "" : "solid 3px green",
          }}
          onClick={() => {
            taskCompleted(task.id);
          }}
          className="icon"
        >
          <CheckIcon
            className={`text-green-500 rounded-4xl ${
              task.completed ? "text-white" : "text-green-500"
            }`}
          />
        </Button>
      </div>

      <div id="text">
        <div id="text-content" className="py-5 px-4">
          <h3 id="title" className="text-right text-xl flex-wrap">
            {task.title}
          </h3>
          <p
            id="description"
            className="font-[200] text-indigo-200 text-right mt-2"
          >
            {task.desc}
          </p>
        </div>
      </div>
    </div>
  );
}
