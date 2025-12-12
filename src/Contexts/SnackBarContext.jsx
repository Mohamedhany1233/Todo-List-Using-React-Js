import { createContext, useState } from "react";

export const SnackBarContext = createContext();

// Components
import SnackbarMessage from "../SnackBar";

export const SnackBarProvider = ({ children }) => {
  const [showSnackBar, setShowSnackBar] = useState({
    show: false,
    message: "",
    bgcolor: "",
  });

  function handleSnackBar(mess, bgcolor) {
    setShowSnackBar((prev) => ({
      ...prev,
      show: true,
      message: mess,
      bgcolor: bgcolor,
    }));
    setTimeout(
      () => setShowSnackBar((prev) => ({ ...prev, show: false })),
      2000
    );
  }

  return (
    <SnackBarContext.Provider value={handleSnackBar}>
      {children}
      <SnackbarMessage
        open={showSnackBar.show}
        message={showSnackBar.message}
        bgcolor={showSnackBar.bgcolor}
      />
    </SnackBarContext.Provider>
  );
};
