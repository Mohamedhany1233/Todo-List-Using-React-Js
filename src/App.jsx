// imports
import "./App.css";

// Hooks
import TodoList from "./TodoList";
import { useState, useReducer } from "react";
import { TasksProvider } from "./Contexts/TasksContext";

// Components
import TodoTaskEdit from "./TodoTaskEdit";
import { SnackBarProvider } from "./Contexts/SnackBarContext";
// Contexts
import { showEditContainerContext } from "./Contexts/showEditContainerContext";
import { SnackBarContext } from "./Contexts/SnackBarContext";

function App() {
  const [editContainer, showEditContainer] = useState("hidden");

  function changeShowEditContainer(value) {
    showEditContainer(value);
  }

  return (
    <>
      <SnackBarProvider>
        <TasksProvider>
          <showEditContainerContext.Provider
            value={{
              show: editContainer,
              setShowEditContainer: changeShowEditContainer,
            }}
          >
            <TodoList />
            <TodoTaskEdit />
          </showEditContainerContext.Provider>
        </TasksProvider>
      </SnackBarProvider>
    </>
  );
}

export default App;
