// Components
import TodoAdd from "./TodoAdd";
import TodoUncompleted from "./TodoUncompleted";
import TodoHeader from "./TodoHeader";
import TodoCompleted from "./TodoCompleted";
import TodoAll from "./TodoAll";

// React Router
import { Routes, Route } from "react-router";

export default function TodoApp() {
  return (
    <>
      <div
        className="bg-white p-3 flex rounded flex-col w-[32em] m-auto max-sm:w-[95%]"
        id="todo-app"
      >
        <TodoHeader />
        <hr className=" border-gray-300 w-full my-5" />

        <Routes>
          <Route path="/unCompleted" element={<TodoUncompleted />} />
          <Route path="/Completed" element={<TodoCompleted />} />
          <Route path="/" element={<TodoAll />} />
        </Routes>
        <TodoAdd />
      </div>
    </>
  );
}
