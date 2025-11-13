import { Box } from "@mui/material";
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Layout } from "../-components/main-layout";
import { EducadorSidebar } from "../educador/-components/sidebar";

export const Route = createFileRoute("/_private/estudante")({
    component: EstudanteLayout,
});

export default function EstudanteLayout() {
    return (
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
                <Outlet />
            </Box>
        </Layout>
    );
}
