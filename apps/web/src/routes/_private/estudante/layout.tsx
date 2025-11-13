import { Box } from "@mui/material";
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { Layout } from "../-components/main-layout";
import { EstudanteSidebar } from "./-components/sidebar";

export const Route = createFileRoute("/_private/estudante")({
    component: EstudanteLayout,
});

export default function EstudanteLayout() {
    return (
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
                <Outlet />
            </Box>
        </Layout>
    );
}
