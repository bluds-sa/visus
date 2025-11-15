import AssignmentIcon from "@mui/icons-material/Assignment";
import HelpIcon from "@mui/icons-material/Help";
import HomeIcon from "@mui/icons-material/Home";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import LogoutIcon from "@mui/icons-material/Logout";
import SettingsAccessibilityIcon from "@mui/icons-material/SettingsAccessibility";
import { Box, IconButton, Tooltip, Typography } from "@mui/material";
import { Link } from "@tanstack/react-router";

export function EstudanteSidebar() {
    const menu = [
        {
            icon: <HomeIcon />,
            label: "Home",
            to: "/estudante",
        },
        {
            icon: <SettingsAccessibilityIcon />,
            label: "Acessibilidade",
            to: "/estudante/acessibilidade",
        },
        {
            icon: <LibraryBooksIcon />,
            label: "Disciplinas",
            to: "/estudante/disciplinas",
        },
        {
            icon: <AssignmentIcon />,
            label: "Tarefas",
            to: "/estudante/tarefas",
        },
    ];

    const bottom = [
        { icon: <HelpIcon />, label: "Ajuda", to: "/estudante/ajuda" },
        { icon: <LogoutIcon />, label: "Sair", to: "/", color: "error.main" },
    ];

    return (
        <Box
            sx={{
                width: 90,
                bgcolor: "background.paper",
                borderRight: 1,
                borderColor: "divider",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                py: 2,
                borderRadius: "16px 0 0 16px",
                ml: 1,
                mt: 1,
                mb: 1,
                boxShadow: 2,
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
                    transition: "opacity 0.3s ease",
                    "&:hover": { opacity: 0.9 },
                }}
            />

            {/* Menu principal */}
            {menu.map((item) => (
                <Tooltip key={item.label} title={item.label} placement="right">
                    <Box
                        component={Link}
                        to={item.to}
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textDecoration: "none",
                            color: "text.secondary",
                            mb: 2,
                            borderRadius: 2,
                            px: 1,
                            py: 0.5,
                            "&:hover": {
                                color: "primary.main",
                                bgcolor: "action.hover",
                                transform: "translateY(-2px)",
                                transition: "all 0.2s ease",
                            },
                        }}
                    >
                        <IconButton
                            color="inherit"
                            size="large"
                            sx={{ transition: "color 0.2s ease" }}
                        >
                            {item.icon}
                        </IconButton>
                        <Typography
                            variant="caption"
                            sx={{
                                fontSize: "0.7rem",
                                fontWeight: 500,
                            }}
                        >
                            {item.label}
                        </Typography>
                    </Box>
                </Tooltip>
            ))}

            <Box sx={{ flex: 1 }} />

            {/* Menu inferior */}
            {bottom.map((item) => (
                <Tooltip key={item.label} title={item.label} placement="right">
                    <Box
                        component={Link}
                        to={item.to}
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            textDecoration: "none",
                            color: item.color || "text.secondary",
                            mb: 2,
                            borderRadius: 2,
                            px: 1,
                            py: 0.5,
                            "&:hover": {
                                color: item.color
                                    ? "error.dark"
                                    : "primary.main",
                                bgcolor: "action.hover",
                                transform: "translateY(-2px)",
                                transition: "all 0.2s ease",
                            },
                        }}
                    >
                        <IconButton
                            color="inherit"
                            size="large"
                            sx={{ transition: "color 0.2s ease" }}
                        >
                            {item.icon}
                        </IconButton>
                        <Typography
                            variant="caption"
                            sx={{
                                fontSize: "0.7rem",
                                fontWeight: 500,
                            }}
                        >
                            {item.label}
                        </Typography>
                    </Box>
                </Tooltip>
            ))}
        </Box>
    );
}
