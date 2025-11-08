import { AppBar, Box, Button, Toolbar, Typography } from "@mui/material";
import { Link } from "@tanstack/react-router";

export function NavBar() {
    return (
        <AppBar
            position="static"
            elevation={0}
            sx={{
                bgcolor: "common.white",
                color: "text.primary",
                borderBottom: 1,
                borderColor: "divider",
            }}
        >
            <Toolbar sx={{ gap: 2 }}>
                <Box
                    component={Link}
                    to="/"
                    sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        textDecoration: "none",
                        color: "inherit",
                        mr: 2,
                    }}
                >
                    <Box
                        component="img"
                        src="/src/assets/logo.svg"
                        alt="Visus"
                        sx={{ height: 28, width: "auto", mr: 1 }}
                    />
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Visus
                    </Typography>
                </Box>

                <Box sx={{ flex: 1 }} />

                <Button variant="contained" component={Link} to="/cadastro">
                    Entrar
                </Button>
            </Toolbar>
        </AppBar>
    );
}
