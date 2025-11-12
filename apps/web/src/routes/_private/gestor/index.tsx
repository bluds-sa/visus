import { Box } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import { GestorSidebar } from "../../../_components/sidebar-gestor";
import { Layout } from "../layout";

export const Route = createFileRoute("/_private/gestor/gestorHome")({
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
