import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import {
    Alert,
    Box,
    Button,
    CircularProgress,
    Container,
    IconButton,
    InputAdornment,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useAuth } from "../../lib/hooks/useAuth";

function getDashboardRoute(user) {
    if (!user || !user.roles) return "/";
    if (user.roles.includes("GESTOR")) return "/gestor";
    if (user.roles.includes("EDUCADOR")) return "/educador";
    if (user.roles.includes("ESTUDANTE")) return "/estudante";
    return "/";
}

function LoginPage() {
    const navigate = useNavigate();
    const { login, isLoading, error, isAuthenticated, user } = useAuth();

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);

    // Redirect if already authenticated
    useEffect(() => {
        if (isAuthenticated && user) {
            navigate({ to: getDashboardRoute(user) });
        }
    }, [isAuthenticated, user, navigate]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLocalError(null);

        if (!email || !senha) {
            setLocalError("Email e senha são obrigatórios");
            return;
        }

        try {
            await login({ email, senha });
        } catch (err) {
            // Error is handled by useAuth hook
            const errorMessage = error || "Erro ao realizar login";
            setLocalError(errorMessage);
        }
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

                {(error || localError) && (
                    <Alert severity="error">{error || localError}</Alert>
                )}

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
                            disabled={isLoading}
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
                            disabled={isLoading}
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
                                                disabled={isLoading}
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
                                disabled={isLoading}
                            >
                                Esqueceu sua senha?
                            </Button>

                            <Button 
                                type="submit" 
                                variant="contained"
                                disabled={isLoading}
                            >
                                {isLoading ? <CircularProgress size={24} /> : "Entrar"}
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
