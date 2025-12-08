
import React from "react";
import { Box, Typography, Divider, List, ListItem, ListItemText } from "@mui/material";

const ProfessionalProf = () => {
  const projects = [
    "Portfolio Website",
    "Car Rental Management System",
    "Hussle Hard",
    "UI/UX Wireframe Designs",
    "Church Management System",
    "Canva Design Projects",
    "Gallery App",
  ];

  return (
    <Box sx={{ maxWidth: 900, mx: "auto", mt: { xs: 4, md: 10 }, px: 3 }}>
      <Typography variant="h3" fontWeight="bold" textAlign="center" color="#1e2a44" gutterBottom>
        Professional Profile
      </Typography>
      <Typography variant="h5" textAlign="center" color="text.secondary" mb={6}>
        Web Developer | UI/UX Designer
      </Typography>
      <Divider sx={{ width:700, height: 5, mx: "auto", bgcolor: "#090909ff", borderRadius: 3, mb: 8 }} />

      {/* Experience */}
      <Box mb={10} textAlign="center">
        <Typography variant="h5" fontWeight="bold" color="#1e2a44" mb={4}>
          Experience
        </Typography>
        <Box
          sx={{
            bgcolor: "white",
            p: 5,
            borderRadius: 4,
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            maxWidth: 650,
            mx: "auto",
          }}
        >
          <Typography variant="h6" fontWeight="bold" color="#1e2a44">
            Web Development
          </Typography>
          <Typography color="text.secondary" sx={{ display: "block", mb: 2 }}>
            2023 – Present
          </Typography>
          <Typography color="text.primary" sx={{ lineHeight: 1.8 }}>
            Web development projects including portfolio websites, car rental management systems, church management systems, and various UI/UX wireframe designs. Skilled in front-end technologies and passionate about creating user-friendly digital experiences.
          </Typography>
        </Box>
      </Box>

      {/* Education */}
      <Box mb={10} textAlign="center">
        <Typography variant="h5" fontWeight="bold" color="#1e2a44" mb={4}>
          Education
        </Typography>
        <Box
          sx={{
            bgcolor: "white",
            p: 5,
            borderRadius: 4,
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
            maxWidth: 650,
            mx: "auto",
          }}
        >
          <Typography variant="h6" fontWeight="bold" color="#1e2a44">
            Bachelor of Science in Information Technology (BSIT)
          </Typography>
          <Typography fontWeight="medium" color="text.primary">
            Cebu Technological University
          </Typography>
          <Typography color="text.secondary">
            2023 – 2027 (Expected Graduation)
          </Typography>
        </Box>
      </Box>

      {/* Featured Projects – Centered, No Icons */}
      <Box textAlign="center">
        <Typography variant="h5" fontWeight="bold" color="#1e2a44" mb={6}>
          Featured Projects
        </Typography>
        <List sx={{ maxWidth: 600, mx: "auto" }}>
          {projects.map((project) => (
            <ListItem
              key={project}
              disableGutters
              sx={{
                justifyContent: "center",
                py: 1.8,
              }}
            >
              <ListItemText
                primary={project}
                primaryTypographyProps={{
                  fontSize: "1.3rem",
                  fontWeight: 500,
                  color: "#1e2a44",
                  textAlign: "center",
                }}
              />
            </ListItem>
          ))}
        </List>
      </Box>
    </Box>
  );
};

export default ProfessionalProf;