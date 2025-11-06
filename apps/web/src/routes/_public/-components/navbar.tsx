import { AppBar, Button, Toolbar, Typography } from "@mui/material";
import { Link } from "@tanstack/react-router";
import { useColorMode } from "../../../theme-toggle";

export function NavBar() {
    const { toggle } = useColorMode();

    return (
        <AppBar position="static">
            <Toolbar>
                <Typography variant="h6" sx={{ flex: 1 }}>
                    Visus
                </Typography>
                <Button variant="contained" onClick={toggle}>
                    Alternar claro/escuro
                </Button>
                <Button color="inherit" component={Link} to="/">
                    Home
                </Button>
                <Button color="inherit" component={Link} to="/sobre">
                    Sobre
                </Button>
            </Toolbar>
        </AppBar>
    );
}
