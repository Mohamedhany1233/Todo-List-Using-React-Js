// hooks
import { createContext, useState, useEffect, useReducer } from "react";

// reducers
import tasksReducer from "../reducers/tasksReducers";

export const TasksContext = createContext();
import { useContext } from "react";
import { SnackBarContext } from "./SnackBarContext";

export const TasksProvider = ({ children }) => {
  const [tasks, dispatch] = useReducer(tasksReducer, []);
  const [newEditContent, setNewEditContent] = useState({
    id: "",
    newTitle: "",
    desc: "",
  });
  const handleSnackBar = useContext(SnackBarContext);

  useEffect(() => {
    dispatch({ type: "get" });
  }, []);

  function handleAddTask(value) {
    dispatch({ type: "added", payload: value });
    handleSnackBar("تمت الاضافة بنجاح");
  }

  function handleDeleteTask(taskId) {
    dispatch({ type: "deleted", payload: taskId });
    handleSnackBar("تم الحذف بنجاح", "#b80000");
  }

  function submitEditTask(taskId) {
    dispatch({
      type: "update",
      payload: {
        id: taskId,
        newEditContent,
      },
    });
    handleSnackBar("تم التعديل بنجاح");
  }

  function handleCompleteTask(taskId) {
    dispatch({ type: "completeTask", payload: taskId });
    handleSnackBar("تمت الاضافة بنجاح");
  }

  return (
    <TasksContext.Provider
      value={{
        tasksArray: tasks,
        handleAdd: handleAddTask,
        handleDel: handleDeleteTask,
        handleEdit: setNewEditContent,
        editValue: newEditContent,
        SubmitEdit: submitEditTask,
        handleCompletedTask: handleCompleteTask,
      }}
    >
      {children}
    </TasksContext.Provider>
  );
};
