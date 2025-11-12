import { Box } from "@mui/material";
import { Outlet } from "@tanstack/react-router";
import { NavBar } from "./-components/navbar";

interface LayoutProps {
    Sidebar: React.ReactNode;
}

export function Layout({ Sidebar }: LayoutProps) {
    return (
        <Box
            sx={{
                display: "flex",
                height: "100vh",
                bgcolor: "background.default",
            }}
        >
            {/* Sidebar dinâmica */}
            {Sidebar}

            {/* Área principal */}
            <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <NavBar />

                <Box
                    component="main"
                    sx={{
                        flex: 1,
                        p: 3,
                        overflowY: "auto",
                    }}
                >
                    <Outlet />
                </Box>
            </Box>
        </Box>
    );
}
