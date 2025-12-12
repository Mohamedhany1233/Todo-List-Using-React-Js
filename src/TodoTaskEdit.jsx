// Material Ui Components
import { Button, Stack } from "@mui/material";
import TextField from "@mui/material/TextField";

// Hooks
import { useContext } from "react";

// Contexts
import { TasksContext } from "./Contexts/TasksContext";
import { showEditContainerContext } from "./Contexts/showEditContainerContext";

export default function TodoTaskEdit() {
  const tasks = useContext(TasksContext);
  const showEditContainer = useContext(showEditContainerContext);

  function closeEditContainer() {
    showEditContainer.setShowEditContainer("unshow");
  }

  function handleEditTitle(e) {
    tasks.handleEdit({
      ...tasks.editValue,
      newTitle: e.target.value,
    });
  }

  function handleEditDesc(e) {
    tasks.handleEdit({
      ...tasks.editValue,
      desc: e.target.value,
    });
  }

  function submitEdit() {
    tasks.SubmitEdit(tasks.editValue.id);
    closeEditContainer();
  }

  return (
    <div
      className={`todo-task-edit absolute top-0 bg-black/50 flex justify-center items-center w-full h-full z-10 shadow-2xl ${showEditContainer.show} `}
    >
      <div className=" px-3 py-3 w-[35em] bg-white rounded max-sm:w-[90%]">
        <h2 className="text-right text-xl">تعديل المهمة</h2>
        <Stack direction="column" spacing={2} sx={{ py: "10px" }}>
          <TextField
            id="standard-basic"
            label="العنوان"
            variant="standard"
            value={tasks.editValue.newTitle}
            onChange={(e) => {
              handleEditTitle(e);
            }}
            sx={{
              "& .MuiInputLabel-root.Mui-focused": {
                color: "#b01131",
              },
              "& .MuiInput-underline:after": {
                borderBottomColor: "#b01131",
                borderBottomWidth: "1px",
              },
            }}
          />
          <TextField
            id="standard-basic"
            label="التفاصيل"
            variant="standard"
            value={tasks.editValue.desc}
            onChange={(e) => {
              handleEditDesc(e);
            }}
            sx={{
              "& .MuiInputLabel-root": {},
              "& .MuiInputLabel-root.Mui-focused": {
                color: "#b01131",
              },
              "& .MuiInput-underline:after": {
                borderBottomColor: "#b01131", // اللون بعد الفوكس
                borderBottomWidth: "1px", // سمك الخط
              },
            }}
          />
        </Stack>

        <Stack direction="row" sx={{ marginTop: "10px" }} spacing={2}>
          <Button
            variant="text"
            sx={{ color: "#b01131" }}
            onClick={() => {
              submitEdit();
            }}
          >
            تعديل
          </Button>
          <Button
            variant="text"
            sx={{ color: "#b01131" }}
            onClick={closeEditContainer}
          >
            الغاء
          </Button>
        </Stack>
      </div>
    </div>
  );
}
