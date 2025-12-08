// apps/web/src/routes/_public/login.tsx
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
import * as React from "react";

// =========================
// 🔌 INTEGRAÇÃO COM A API
// =========================

// (A) — KUBB (quando os hooks gerados existirem, descomente e use)
// import { useAuthLoginMutation } from "@visus/api/react-query"; // <— ajuste o nome conforme o gerado
// import { setClient } from "@visus/api/client";
// setClient({ baseUrl: import.meta.env.VITE_API_URL ?? "http://localhost:8080" });

// (B) — FETCH DIRETO (habilitado por padrão)
const API_BASE = import.meta.env.VITE_API_URL ?? "http://localhost:8080";
async function loginViaFetch(params: { email: string; senha: string }) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(params),
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    throw new Error(msg || `Falha no login (${res.status})`);
  }
  const data = await res.json();
  // Ajuste estas chaves conforme o retorno real do seu back-end
  const token = data.token ?? data.accessToken ?? "";
  const user = data.user ?? data;

  if (token) localStorage.setItem("access_token", token);
  if (user) localStorage.setItem("user", JSON.stringify(user));
  return user as { roles?: string[] };
}

function getDashboardRoute(user?: { roles?: string[] }) {
  if (!user?.roles) return "/";
  if (user.roles.includes("GESTOR")) return "/gestor";
  if (user.roles.includes("EDUCADOR")) return "/educador";
  if (user.roles.includes("ESTUDANTE")) return "/estudante";
  return "/";
}

function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = React.useState("");
  const [senha, setSenha] = React.useState("");
  const [mostrarSenha, setMostrarSenha] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(false);

  // (A) — KUBB (descomente quando existir)
//   const loginMutation = useAuthLoginMutation({
//     onSuccess: (data) => {
//       // ajuste de chaves conforme o gerado pelo Kubb/back-end
//       const token = (data as any).token ?? (data as any).accessToken ?? "";
//       const user = (data as any).user ?? data;
//       if (token) localStorage.setItem("access_token", token);
//       if (user) localStorage.setItem("user", JSON.stringify(user));
//       navigate({ to: getDashboardRoute(user) });
//     },
//     onError: (e: any) => setError(e?.message ?? "Erro ao realizar login"),
//   });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!email || !senha) {
      setError("E-mail e senha são obrigatórios.");
      return;
    }

    // (A) — KUBB
    // return loginMutation.mutate({ body: { email, senha } });

    // (B) — FETCH
    try {
      setLoading(true);
      const user = await loginViaFetch({ email, senha });
      navigate({ to: getDashboardRoute(user) });
    } catch (err: any) {
      setError(err?.message ?? "Erro ao realizar login");
    } finally {
      setLoading(false);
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
            to="/_public/cadastro"
            variant="text"
            size="small"
            sx={{ textTransform: "none", px: 0 }}
          >
            Cadastre-se.
          </Button>
        </Typography>

        {error && <Alert severity="error">{error}</Alert>}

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
              disabled={loading}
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
              disabled={loading}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                        onClick={() => setMostrarSenha((v) => !v)}
                        onMouseDown={(e) => e.preventDefault()}
                        edge="end"
                        disabled={loading}
                      >
                        {mostrarSenha ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Button
                component={Link}
                to="/_public/recuperar-senha"
                variant="text"
                sx={{ textTransform: "none", px: 0 }}
                disabled={loading}
              >
                Esqueceu sua senha?
              </Button>

              <Button type="submit" variant="contained" disabled={loading}>
                {loading ? <CircularProgress size={24} /> : "Entrar"}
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
