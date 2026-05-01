import { Box, Stack } from "@mui/material";
import { Outlet } from "react-router-dom";
import Header from "./components/Header";

function App() {
  return (
    <>
      <Header />
      <Box sx={[(theme) => theme.mixins.toolbar]}></Box>
      <Outlet />
    </>
  );
}

export default App;
