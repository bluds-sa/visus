import { createFileRoute } from "@tanstack/react-router";
import { Box } from "@mui/material";
import { Layout } from "../layout";
import { EducadorSidebar } from "../../../_components/sidebar-educador";

export const Route = createFileRoute("/_private/_common/_home/_educador/educadorHome")({
  component: () => (
    <Layout Sidebar={<EducadorSidebar />}>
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
