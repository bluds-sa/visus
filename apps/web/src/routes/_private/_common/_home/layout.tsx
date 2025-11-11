import { createFileRoute, Outlet } from '@tanstack/react-router';
import { Box, Typography } from "@mui/material";
import { NavBar } from "../../_components/navbar";
import { SideBar } from "../../_components/sidebar";

export const Route = createFileRoute('/_private/_common/_home')({
  component: PrivateLayout,
});

function PrivateLayout() {
  return (
    <Box sx={{ display: "flex", height: "100vh", bgcolor: "background.default" }}>
      {/* Sidebar fixa */}
      <SideBar />

      {/* Área principal */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Navbar superior */}
        <NavBar />

        {/* Conteúdo principal */}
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
