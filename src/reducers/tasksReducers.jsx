export default function tasksReducer(currentTask, action) {
  switch (action.type) {
    case "added": {
      const task = action.payload;
      const newTask = [...currentTask, task];
      localStorage.setItem("tasks", JSON.stringify(newTask));
      return newTask;
    }

    case "deleted": {
      const taskId = action.payload;
      const updateTasks = currentTask.filter((t) => t.id !== taskId);
      localStorage.setItem("tasks", JSON.stringify(updateTasks));
      return updateTasks;
    }

    case "update": {
      const taskId = action.payload.id;
      const newEditContent = action.payload.newEditContent;

      const updateTasks = currentTask.map((t) =>
        t.id == taskId
          ? { ...t, title: newEditContent.newTitle, desc: newEditContent.desc }
          : t
      );
      localStorage.setItem("tasks", JSON.stringify(updateTasks));
      return updateTasks;
    }

    case "completeTask": {
      const taskId = action.payload;

      const updateTasks = currentTask.map((t) =>
        t.id == taskId ? { ...t, completed: !t.completed } : t
      );
      localStorage.setItem("tasks", JSON.stringify(updateTasks));
      return updateTasks;
    }

    case "get": {
      const isThereStorageTasks =
        JSON.parse(localStorage.getItem("tasks")) ?? [];
      return isThereStorageTasks;
    }

    default:
      throw Error(`unknow action ${action.type}`);
  }
}
