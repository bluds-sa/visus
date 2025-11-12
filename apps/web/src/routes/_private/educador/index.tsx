import { Box } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import { EducadorSidebar } from "../-components/sidebar-educador";
import { Layout } from "../layout";

export const Route = createFileRoute("/_private/educador/")({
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
            </Box>
        </Layout>
    ),
});
