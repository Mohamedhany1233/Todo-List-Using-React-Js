// Material Ui Components
import TextField from "@mui/material/TextField";
import { Button } from "@mui/material";
import Stack from "@mui/material/Stack";

// Hooks
import { useContext, useState } from "react";

// Contexts
import { TasksContext } from "./Contexts/TasksContext";

// uuid Library
import { v4 as uuidv4 } from "uuid";

export default function TodoAdd() {
  const tasks = useContext(TasksContext);
  const [inputValue, setInputValue] = useState("");

  function addTask() {
    tasks.handleAdd({
      id: uuidv4(),
      title: inputValue,
      desc: "",
      completed: false,
    });
    setInputValue("");
  }

  return (
    <>
      <Stack direction="row" spacing={1}>
        <Button
          variant="contained"
          className="w-[170px]"
          sx={{
            backgroundColor: "#ab213d",
            ":hover": {
              backgroundColor: "#b01131",
            },
            fontSize: "15px",
            fontFamily: "inherit",
            marginTop: "20px",
          }}
          disabled={inputValue.length == 0}
          onClick={addTask}
        >
          أضافة
        </Button>
        <TextField
          id="outlined-basic"
          label="عنوان المهمة"
          variant="outlined"
          sx={{
            flex: "1",
            "& .MuiOutlinedInput-root.Mui-focused fieldset": {
              borderColor: "#ab213d",
            },
            "& .MuiInputLabel-root.Mui-focused": {
              color: "#ab213d",
            },
            "& .MuiInputLabel-root": {
              fontFamily: "inherit",
              fontSize: "14px",
              bgcolor: "white",
            },
          }}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
      </Stack>
    </>
  );
}
