import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupsIcon from "@mui/icons-material/Groups";
import HelpIcon from "@mui/icons-material/Help";

import HomeIcon from "@mui/icons-material/Home";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import LogoutIcon from "@mui/icons-material/Logout";
import SchoolIcon from "@mui/icons-material/School";
import SettingsAccessibilityIcon from "@mui/icons-material/SettingsAccessibility";
import SummarizeIcon from "@mui/icons-material/Summarize";
import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import { Link } from "@tanstack/react-router";
import { useState } from "react";

export function GestorSidebar() {
    const [expanded, setExpanded] = useState(false);

    const menu = [
        {
            icon: <HomeIcon />,
            label: "Home",
            to: "/gestor",
        },
        {
            icon: <SettingsAccessibilityIcon />,
            label: "Acessibilidade",
            to: "/gestor/acessibilidade",
        },
        {
            icon: <DashboardIcon />,
            label: "Dashboard",
            to: "/gestor/dashboard",
        },
        {
            icon: <SchoolIcon />,
            label: "Disciplinas",
            to: "/gestor/disciplinas",
        },
        { icon: <GroupsIcon />, label: "Usuários", to: "/gestor/usuarios" },
        { icon: <LibraryBooksIcon />, label: "Equipes", to: "/gestor/equipes" },
        {
            icon: <SummarizeIcon />,
            label: "Relatórios",
            to: "/gestor/relatorios",
        },
    ];

    const bottom = [
        { icon: <HelpIcon />, label: "Ajuda", to: "/gestor/ajuda" },
        { icon: <LogoutIcon />, label: "Sair", to: "/", color: "error.main" },
    ];

    return (
        <Box
            onMouseEnter={() => setExpanded(true)}
            onMouseLeave={() => setExpanded(false)}
            sx={{
                width: expanded ? 220 : 90,
                transition: "width 0.3s ease",
                bgcolor: "background.paper",
                borderRight: 1,
                borderColor: "divider",
                display: "flex",
                flexDirection: "column",
                alignItems: expanded ? "flex-start" : "center",
                py: 2,
                borderRadius: "16px 0 0 16px",
                ml: 1,
                mt: 1,
                mb: 1,
                boxShadow: 2,
                overflowY: "auto",
                "&::-webkit-scrollbar": { display: "none" },
            }}
        >
            {/* Logo */}
            <Box
                component="img"
                src="/src/assets/logo.svg"
                alt="logo"
                sx={{
                    height: 36,
                    mb: 3,
                    ml: expanded ? 2 : 0,
                    alignSelf: expanded ? "flex-start" : "center",
                    transition: "all 0.3s",
                }}
            />

            {/* Menu principal */}
            <Box sx={{ flex: 1 }}>
                {menu.map((item) => (
                    <Tooltip
                        key={item.label}
                        title={!expanded ? item.label : ""}
                        placement="right"
                    >
                        <Box
                            component={Link}
                            to={item.to}
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                textDecoration: "none",
                                color: "text.secondary",
                                mb: 1,
                                px: expanded ? 2 : 0,
                                "&:hover": {
                                    color: "primary.main",
                                    bgcolor: "action.hover",
                                },
                                transition: "all 0.3s",
                            }}
                        >
                            <IconButton color="inherit" size="large">
                                {item.icon}
                            </IconButton>
                            {expanded && (
                                <Typography variant="body2" sx={{ ml: 1 }}>
                                    {item.label}
                                </Typography>
                            )}
                        </Box>
                    </Tooltip>
                ))}
            </Box>

            {/* Menu inferior */}
            {bottom.map((item) => (
                <Tooltip
                    key={item.label}
                    title={!expanded ? item.label : ""}
                    placement="right"
                >
                    <Box
                        component={Link}
                        to={item.to}
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            textDecoration: "none",
                            color: item.color || "text.secondary",
                            mb: 1,
                            px: expanded ? 2 : 0,
                            "&:hover": {
                                color: item.color
                                    ? "error.dark"
                                    : "primary.main",
                                bgcolor: "action.hover",
                            },
                            transition: "all 0.3s",
                        }}
                    >
                        <IconButton color="inherit" size="large">
                            {item.icon}
                        </IconButton>
                        {expanded && (
                            <Typography variant="body2" sx={{ ml: 1 }}>
                                {item.label}
                            </Typography>
                        )}
                    </Box>
                </Tooltip>
            ))}
        </Box>
    );
}
