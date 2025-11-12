import { Box } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import { EstudanteSidebar } from "../../../_components/sidebar-estudante";
import { Layout } from "../layout"; // ✅ continua correto

export const Route = createFileRoute("/_private/estudante/estudanteHome")({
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
