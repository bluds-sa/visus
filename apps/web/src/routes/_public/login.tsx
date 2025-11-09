import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import {
    Box,
    Button,
    Container,
    IconButton,
    InputAdornment,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

function LoginPage() {
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        console.log({ email, senha });
    }

    return (
        <Container maxWidth="sm" sx={{ py: 6 }}>
            <Stack spacing={3}>
                <Typography variant="h4">Entrar</Typography>

                <Typography variant="body2" color="text.secondary">
                    Ainda não possui uma conta?{" "}
                    <Button
                        component={Link}
                        to="/cadastro"
                        variant="text"
                        size="small"
                        sx={{ textTransform: "none", px: 0 }}
                    >
                        Cadastre-se.
                    </Button>
                </Typography>

                <Box component="form" onSubmit={handleSubmit} noValidate>
                    <Stack spacing={2}>
                        <TextField
                            label="E-mail"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            fullWidth
                            required
                            autoComplete="email"
                            slotProps={{ input: { inputMode: "email" } }}
                        />

                        <TextField
                            label="Senha"
                            type={mostrarSenha ? "text" : "password"}
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            fullWidth
                            required
                            autoComplete="current-password"
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                aria-label={
                                                    mostrarSenha
                                                        ? "Ocultar senha"
                                                        : "Mostrar senha"
                                                }
                                                onClick={() =>
                                                    setMostrarSenha((v) => !v)
                                                }
                                                onMouseDown={(e) =>
                                                    e.preventDefault()
                                                }
                                                edge="end"
                                            >
                                                {mostrarSenha ? (
                                                    <VisibilityOff />
                                                ) : (
                                                    <Visibility />
                                                )}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                        >
                            <Button
                                component={Link}
                                to="/recuperar-senha"
                                variant="text"
                                sx={{ textTransform: "none", px: 0 }}
                            >
                                Esqueceu sua senha?
                            </Button>

                            <Button type="submit" variant="contained">
                                Entrar
                            </Button>
                        </Stack>
                    </Stack>
                </Box>
            </Stack>
        </Container>
    );
}

export const Route = createFileRoute("/_public/login")({
    component: LoginPage,
});
