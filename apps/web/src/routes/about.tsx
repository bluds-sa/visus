import { Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

function About() {
  return <Typography>Sobre o projeto Visus.</Typography>;
}

export const Route = createFileRoute("/about")({
  component: About,
});
