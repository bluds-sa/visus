import { createFileRoute } from '@tanstack/react-router'
import { Typography, Box } from "@mui/material";


export const Route = createFileRoute('/_private/_common/_home/home')({
  component: HomePage,
})


function HomePage() {
  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Bem-vindo(a) à sua área!
      </Typography>
      <Typography variant="body1">
        Aqui você verá seus resumos, atividades e notificações.
      </Typography>
    </Box>
  );
}