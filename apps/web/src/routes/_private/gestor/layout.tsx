import { Box } from "@mui/material";
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { requireRole } from "../../../lib/guards/auth";
import { Layout, RoleContext } from "../-components/main-layout";
import { GestorSidebar } from "./-components/sidebar";

export const Route = createFileRoute("/_private/gestor")({
    beforeLoad: () => {
        requireRole(['GESTOR']);
    },
    component: GestorLayout,
});

function GestorLayout() {
    return (
        <RoleContext.Provider value="gestor">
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
                    <Outlet />
                </Box>
            </Layout>
        </RoleContext.Provider>
    );
}
