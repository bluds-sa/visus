import { Box, IconButton, Tooltip } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import SchoolIcon from "@mui/icons-material/School";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import HelpIcon from "@mui/icons-material/Help"; // 👈 Import do ícone de ajuda
import { Link } from "@tanstack/react-router";

export function SideBar() {
  const menu = [
    { icon: <HomeIcon />, label: "Início", to: "/home" },
    { icon: <SchoolIcon />, label: "Turmas", to: "/turmas" },
    { icon: <SettingsIcon />, label: "Configurações", to: "/config" },
   
  ];

  return (
    <Box
      sx={{
        width: 72,
        bgcolor: "background.paper",
        borderRight: 1,
        borderColor: "divider",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        py: 2,
      }}
    >
      {/* Logo compacta ou ícone */}
      <Box
        component="img"
        src="/src/assets/logo.svg"
        alt="logo"
        sx={{ height: 32, mb: 2 }}
      />

      {/* Ícones de navegação */}
      {menu.map((item) => (
        <Tooltip key={item.label} title={item.label} placement="right">
          <IconButton
            component={Link}
            to={item.to}
            sx={{
              color: "text.secondary",
              mb: 1,
              "&:hover": { color: "primary.main" },
            }}
          >
            {item.icon}
          </IconButton>
        </Tooltip>
      ))}

      <Box sx={{ flex: 1 }} />

      {/* Ícone de ajuda acima do logout */}
      <Tooltip title="Ajuda" placement="right">
        <IconButton
          component={Link}
          to="/ajuda" // 👈 pode ajustar para a rota desejada
          sx={{
            color: "text.secondary",
            mb: 1,
            "&:hover": { color: "primary.main" },
          }}
        >
          <HelpIcon />
        </IconButton>
      </Tooltip>

      {/* Logout fixo embaixo */}
      <Tooltip title="Sair" placement="right">
        <IconButton
          component={Link}
          to="/"
          sx={{
            color: "error.main",
            "&:hover": { color: "error.dark" },
          }}
        >
          <LogoutIcon />
        </IconButton>
      </Tooltip>
    </Box>
  );
}
