
import React from "react";
import { Container, Box } from "@mui/material";
import Profile from "./components/Profile";
import ProfessionalProf from "./components/ProfessionalProf";

function App() {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#f5f5f5" }}>
      <Profile />
      <Box component="main" sx={{ flexGrow: 1, p: { xs: 3, md: 6 } }}>
        <ProfessionalProf />
      </Box>
    </Box>
  );
}

export default App;