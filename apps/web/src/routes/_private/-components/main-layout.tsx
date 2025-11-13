import { Box } from "@mui/material";
import { NavBar } from "./navbar";

interface LayoutProps {
    Sidebar: React.ReactNode;
    children: React.ReactNode;
}

export function Layout({ Sidebar, children }: LayoutProps) {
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
                    {children}
                </Box>
            </Box>
        </Box>
    );
}
