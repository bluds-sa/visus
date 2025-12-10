// src/routes/_private/estudante/disciplinas/index.tsx
import MoreVertIcon from "@mui/icons-material/MoreVert";
import SearchIcon from "@mui/icons-material/Search";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Chip,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
  CircularProgress,
  Alert,
} from "@mui/material";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";

import { authStorage } from "../../../../lib/api/auth";

import { useGetDisciplinasByEstudante } from "@visus/api";

// Rota do TanStack
export const Route = createFileRoute("/_private/estudante/disciplinas/")({
  component: EstudanteDisciplinas,
});

export default function EstudanteDisciplinas() {
  const user = authStorage.getUser();
  const estudanteId = user?.id ?? null;

  const [q, setQ] = useState("");

  // Kubb hook: passa como objeto { estudanteId }
  const disciplinasQuery = useGetDisciplinasByEstudante(
    estudanteId ? { estudanteId } : (null as any),
    {
      query: {
        enabled: !!estudanteId,
      },
    }
  );

  const loading = disciplinasQuery.isLoading;
  const error = disciplinasQuery.isError ? (disciplinasQuery.error as any) : null;
  const disciplinas: Array<any> = disciplinasQuery.data ?? [];

  // filtrar localmente pelo input
  const filtered = useMemo(() => {
    const ql = q.trim().toLowerCase();
    if (!ql) return disciplinas;
    return disciplinas.filter((d: any) =>
      `${d.nome ?? ""} ${d.descricao ?? ""} ${d.educadorResponsavel ?? ""}`
        .toLowerCase()
        .includes(ql)
    );
  }, [disciplinas, q]);

  return (
    <Box sx={{ p: 4 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box>
          <Typography variant="h4">Disciplinas</Typography>
          <Typography color="text.secondary" variant="body2">
            Suas turmas e atividades recentes
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <TextField
            size="small"
            placeholder="Pesquisar disciplinas"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
            sx={{ width: 300 }}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </Box>
      </Box>

      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
          <CircularProgress />
        </Box>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Erro ao carregar disciplinas.
        </Alert>
      )}

      {!loading && !error && filtered.length === 0 && (
        <Box
          sx={{
            p: 4,
            bgcolor: "background.paper",
            borderRadius: 1,
            textAlign: "center",
          }}
        >
          <Typography variant="body1" color="text.secondary">
            Nenhuma disciplina encontrada.
          </Typography>
        </Box>
      )}

      {!loading && !error && filtered.length > 0 && (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 3,
            mt: 2,
          }}
        >
          {filtered.map((d: any) => {
            // adaptações por segurança: alguns campos podem ter nomes diferentes
            const id = d.id;
            const title = d.nome ?? d.title ?? "Disciplina";
            const teacher = d.educadorResponsavel ?? d.educadorResponsavelNome ?? "Professor";
            const schedule = d.horario ?? d.schedule ?? "";
            const assignments = d.quantidadeTarefas ?? 0;
            const students = d.quantidadeAlunos ?? 0;
            const color = "#4caf50";

            return (
              <Card
                key={id}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <CardHeader
                  avatar={<Avatar sx={{ bgcolor: color }}>{title.charAt(0)}</Avatar>}
                  action={
                    <IconButton aria-label="settings">
                      <MoreVertIcon />
                    </IconButton>
                  }
                  title={title}
                  subheader={teacher}
                />

                <CardContent sx={{ flex: 1 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {schedule}
                  </Typography>

                  <Box sx={{ display: "flex", gap: 1, alignItems: "center", flexWrap: "wrap" }}>
                    <Chip label={`${assignments} tarefas`} size="small" />
                    <Chip label={`${students} alunos`} size="small" />
                  </Box>
                </CardContent>

                <CardActions>
                  <Button
                    size="small"
                    component={Link}
                    to={`/estudante/disciplinas/${id}`}
                  >
                    Entrar
                  </Button>
                </CardActions>
              </Card>
            );
          })}
        </Box>
      )}
    </Box>
  );
}
