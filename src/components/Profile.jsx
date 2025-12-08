
import React from "react";
import {
  Box,
  Avatar,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import LaptopMacIcon from "@mui/icons-material/LaptopMac";

const Profile = () => {
  const skills = ["Canva", "Figma", "React", "Javascript", "UI/UX Design"];
  const interests = ["Canva Designing", "UI/UX Wireframe design", "Web Development", "Digital Design"];

  return (
    <Box
      sx={{
        width: { xs: "100%", md: 480 },
        bgcolor: "#1e2a44",
        color: "white",
        p: { xs: 4, md: 6 },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        minHeight: { xs: "auto", md: "100vh" },
      }}
    >
      <Avatar
        src="/jamesimg-inhnc.jpg"
        alt="James"
        sx={{ width: 170, height: 170, border: "7px solid white", mb: 4, boxShadow: 8 }}
      />

      <Typography variant="h4" fontWeight="bold" gutterBottom>
        James Carlo
      </Typography>

      <Typography variant="h6" sx={{ color: "#a0d2ff", mb: 7 }}>
        BSIT Student | Promising Web Developer
      </Typography>

      <Box sx={{ width: "100%", maxWidth: 420 }}>
        {/* About */}
        <Typography variant="h6" gutterBottom color="#a0d2ff" fontWeight="bold">
          About
        </Typography>
        <Typography variant="body1" sx={{ mb: 7, lineHeight: 1.9, fontSize: "1.05rem" }}>
          Passionate about crafting engaging and user-friendly web experiences. Eager to learn and grow in the field of web development, with a keen interest in frontend design and UI/UX principles.
        </Typography>

        <Typography variant="h6" gutterBottom color="#a0d2ff" fontWeight="bold">
          Skills
        </Typography>
        <List sx={{ mb: 7, pl: 0 }}>
          {skills.map((skill) => (
            <ListItem
              key={skill}
              disableGutters
              sx={{
                justifyContent: "center",
                py: 1,
              }}
            >
              <ListItemText
                primary={skill}
                primaryTypographyProps={{
                  fontSize: "1.1rem",
                  fontWeight: "500",
                  color: "white",
                }}
                sx={{ textAlign: "center" }}
              />
            </ListItem>
          ))}
        </List>

        <Typography variant="h6" gutterBottom color="#a0d2ff" fontWeight="bold">
          Interests
        </Typography>
        <List sx={{ pl: 0 }}>
          {interests.map((item) => (
            <ListItem
              key={item}
              disableGutters
              sx={{
                justifyContent: "center",
                py: 1,
              }}
            >
              <ListItemText
                primary={item}
                primaryTypographyProps={{
                  fontSize: "1.1rem",
                  fontWeight: "500",
                  color: "white",
                }}
                sx={{ textAlign: "center" }}
              />
            </ListItem>
          ))}
        </List>
      </Box>
    </Box>
  );
};

export default Profile;