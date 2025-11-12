import { createFileRoute } from "@tanstack/react-router";
import { Box } from "@mui/material";
import { Layout } from "../layout"; // ✅ continua correto
import { EstudanteSidebar } from "../../../_components/sidebar-estudante";

export const Route = createFileRoute("/_private/_common/_home/_estudante/estudanteHome")({
  component: () => (
    <Layout Sidebar={<EstudanteSidebar />}>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          p: 3,
          bgcolor: "background.default",
        }}
      >
        {/* Aqui entrará o calendário futuramente */}
      </Box>
    </Layout>
  ),
});
