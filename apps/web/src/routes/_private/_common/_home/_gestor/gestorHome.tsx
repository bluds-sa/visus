import { createFileRoute } from "@tanstack/react-router";
import { Box } from "@mui/material";
import { Layout } from "../layout";
import { GestorSidebar } from "../../../_components/sidebar-gestor";

export const Route = createFileRoute("/_private/_common/_home/_gestor/gestorHome")({
  component: () => (
    <Layout Sidebar={<GestorSidebar />}>
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          p: 3,
          bgcolor: "background.default",
        }}
      >
        {/* Calendário futuramente */}
      </Box>
    </Layout>
  ),
});
