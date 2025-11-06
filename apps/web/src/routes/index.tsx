import { Card, CardContent, Stack, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

function Home() {
  return (
    <Stack spacing={2}>
      <Typography variant="h5">Bem-vindo(a) ao Visus</Typography>
      <Card>
        <CardContent>Conteúdo inicial da Home.</CardContent>
      </Card>
    </Stack>
  );
}

export const Route = createFileRoute("/")({
  component: Home,
});
