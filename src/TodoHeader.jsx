// Material Ui Components
import { Link, useLocation } from "react-router";
import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";

export default function TodoHeader() {
  const location = useLocation();

  return (
    <nav className="text-center">
      <h1 className="font-bold text-5xl mb-10 " id="logo">
        مهامي
      </h1>

      <ButtonGroup
        variant="outlined"
        aria-label="Basic button group"
        sx={{
          "& .MuiButtonGroup-grouped:not(:last-of-type)": {
            borderColor: "#ab213d",
          },
        }}
      >
        <Link to="/unCompleted">
          <Button
            style={{
              borderColor: "#b01131",
            }}
            sx={{
              color: location.pathname === "/unCompleted" ? "#b01131" : "gray",
              fontWeight: "bold",
              ":hover": {
                color: "#b01131",
                transition: "0.3s ease",
              },
            }}
          >
            غير منجز
          </Button>
        </Link>

        <Link to="/Completed">
          <Button
            style={{
              borderColor: "#b01131",
            }}
            sx={{
              color: location.pathname === "/Completed" ? "#b01131" : "gray",
              fontWeight: "bold",
              ":hover": {
                color: "#b01131",
                transition: "0.3s ease",
              },
            }}
          >
            منجز
          </Button>
        </Link>

        <Link to="/">
          <Button
            sx={{
              fontWeight: "bold",
              borderColor: "#ab213d",
              color: location.pathname === "/" ? "#b01131" : "gray",
              ":hover": {
                color: "#b01131",
                transition: "0.3s ease",
              },
            }}
          >
            الكل
          </Button>
        </Link>
      </ButtonGroup>
    </nav>
  );
}
