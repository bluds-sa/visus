
import ApartmentIcon from "@mui/icons-material/Apartment";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import * as React from "react";
import {
  AppBar,
  Avatar,
  Box,
  ButtonBase,
  IconButton,
  Toolbar,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import { Link } from "@tanstack/react-router";
import { useColorMode } from "../../../theme-toggle.tsx";

export function NavBar() {
  const theme = useTheme();
  const paletteMode = theme.palette.mode;
  const { toggle } = useColorMode();

  // Estado do avatar (imagem)
  const [avatarSrc, setAvatarSrc] = React.useState<string | undefined>(
    undefined
  );

  // Função para lidar com upload de imagem
  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setAvatarSrc(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
       bgcolor: "background.paper",
        color: "text.primary",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Toolbar sx={{ gap: 2 }}>
        {/* Logo / título */}
        <Box
          component={Link}
          to="/"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            textDecoration: "none",
            color: "inherit",
            mr: 3,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            Visus
          </Typography>
        </Box>

        <Box sx={{ flex: 1 }} />

        {/* Nome da instituição */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mr: 2, // espaçamento à direita do nome
          }}
        >
          <ApartmentIcon sx={{ color: "text.secondary" }} />
          <Typography
            variant="body1"
            sx={{
              fontWeight: 500,
              color: "text.primary",
              whiteSpace: "nowrap",
            }}
          >
            FATEC São Caetano do Sul
          </Typography>
        </Box>

        {/* Toggle de tema */}
        <Tooltip
          title={
            paletteMode === "dark" ? "Usar tema claro" : "Usar tema escuro"
          }
        >
          <IconButton
            onClick={toggle}
            color="inherit"
            aria-label="Alternar tema"
            sx={{
              "&:focus-visible": {
                outline: `3px solid ${theme.palette.primary.main}`,
                outlineOffset: 2,
              },
            }}
          >
            {paletteMode === "dark" ? <Brightness7Icon /> : <Brightness4Icon />}
          </IconButton>
        </Tooltip>

        {/* Avatar do usuário */}
        <ButtonBase
          component="label"
          role={undefined}
          tabIndex={-1}
          aria-label="Upload avatar"
          sx={{
            borderRadius: "40px",
            ml: 2,
            "&:has(:focus-visible)": {
              outline: "2px solid",
              outlineOffset: "2px",
              outlineColor: theme.palette.primary.main,
            },
          }}
        >
          <Avatar
            alt="Upload new avatar"
            src={avatarSrc}
            sx={{
              width: 40,
              height: 40,
              cursor: "pointer",
              border: "2px solid transparent",
              "&:hover": {
                borderColor: theme.palette.primary.main,
              },
            }}
          />
          <input
            type="file"
            accept="image/*"
            style={{
              border: 0,
              clip: "rect(0 0 0 0)",
              height: "1px",
              margin: "-1px",
              overflow: "hidden",
              padding: 0,
              position: "absolute",
              whiteSpace: "nowrap",
              width: "1px",
            }}
            onChange={handleAvatarChange}
          />
        </ButtonBase>
      </Toolbar>
    </AppBar>
  );
}
