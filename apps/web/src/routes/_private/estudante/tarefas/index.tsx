import { createFileRoute } from "@tanstack/react-router";

// -------------------------
//  REGISTRO DA ROTA (OBRIGATÓRIO)
// -------------------------
export const Route = createFileRoute("/_private/estudante/tarefas/")({
  component: Page,
});

// -------------------------
//  SUA PÁGINA
// -------------------------

import {
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  InputAdornment,
  Tab,
  Tabs,
  TextField,
  Typography,
  LinearProgress,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import UploadFileIcon from "@mui/icons-material/UploadFile";

import { useMemo, useState } from "react";

import { authStorage } from "../../../../lib/api/auth.ts";

import {
  useGetTarefasByDisciplina,
  useGetDisciplinasByEstudante,
  useEnviarResposta,
  useCriarRespostaComUpload,
  type GetTarefasByDisciplinaQueryResponse,
  getTarefasByDisciplinaQueryKey,
} from "@visus/api";

import { useQueryClient } from "@tanstack/react-query";

function Page() {
  const user = authStorage.getUser();
  const estudanteId = user?.id;

  const queryClient = useQueryClient();

  const [query, setQuery] = useState("");
  const [tab, setTab] = useState(0);

  // ------------------------
  // 1. BUSCAR DISCIPLINAS
  // ------------------------
  const disciplinasQuery = useGetDisciplinasByEstudante(estudanteId, {
    query: { enabled: !!estudanteId },
  });

  const disciplinas = disciplinasQuery.data ?? [];

  // ------------------------
  // 2. BUSCAR TAREFAS POR DISCIPLINA (hook por disciplina)
  // ------------------------
  const tarefasPorDisciplina = disciplinas.map((disc) =>
    useGetTarefasByDisciplina(disc.id, {
      query: { enabled: !!disc.id },
    })
  );

  const tarefas: GetTarefasByDisciplinaQueryResponse = tarefasPorDisciplina
    .map((t) => t.data ?? [])
    .flat();

  // Modelo interno adaptado
  type Assignment = {
    id: number;
    title: string;
    description: string;
    dueDate: string;
    points: number;
    status: "open" | "submitted" | "late";
    teacher: string;
    disciplinaId: number;
  };

  // Conversão DTO → internal model
  const assignments: Assignment[] = tarefas.map((t) => {
    const now = new Date();
    const exp = new Date(t.dataExpiracao);

    let status: Assignment["status"] = "open";
    if (exp < now) status = "late";
    // if t.resposta do estudante existe, you could mark submitted; API DTO didn't include that flag here,
    // so we keep 'submitted' only via local logic if needed later.

    return {
      id: t.id,
      disciplinaId: t.disciplinaId,
      title: t.titulo,
      description: t.resumoConteudo ?? "",
      dueDate: t.dataExpiracao,
      points: t.valorTotal,
      status,
      teacher: t.educadorResponsavel ?? "Professor",
    };
  });

  // FILTROS
  const filtered = useMemo(() => {
    let list = assignments;

    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter((a) =>
        `${a.title} ${a.description} ${a.teacher}`
          .toLowerCase()
          .includes(q)
      );
    }

    if (tab === 0) return list.filter((a) => a.status === "open");
    if (tab === 1) return list.filter((a) => a.status === "submitted");
    if (tab === 2) return list.filter((a) => a.status === "late");

    return list;
  }, [assignments, query, tab]);

  // ------------------------
  // POPUPS / FORMULÁRIO DE ENVIO
  // ------------------------
  const [selected, setSelected] = useState<Assignment | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Form fields for resposta
  const [commentText, setCommentText] = useState("");
  const [file, setFile] = useState<File | null>(null);

  // mutations (Kubb)
  const enviarRespostaMutation = useEnviarResposta();
  const criarRespostaComUploadMutation = useCriarRespostaComUpload();

  // UI helpers
  function openTask(a: Assignment) {
    setSelected(a);
    setCommentText("");
    setFile(null);
    setDialogOpen(true);
  }

  function closeTask() {
    setDialogOpen(false);
    setSelected(null);
    setCommentText("");
    setFile(null);
  }

  function confirmEntrega() {
    setConfirmOpen(true);
  }

  async function finalizarEntrega() {
    if (!selected) return;
    if (!estudanteId) {
      alert("Usuário não autenticado.");
      setConfirmOpen(false);
      return;
    }

    // Disable confirm while processing via mutation isLoading flags below.
    try {
      // If a file was selected -> use multipart upload endpoint
      if (file) {
        // criarRespostaComUpload espera um objeto que Kubb transforma com buildFormData:
        // { tarefaId, conteudoTexto, arquivo }
        await criarRespostaComUploadMutation.mutateAsync({
          data: {
            tarefaId: selected.id,
            conteudoTexto: commentText || "",
            arquivo: file,
          },
        });
      } else {
        // enviarResposta expects payload: { tarefaId, estudanteId, caminhoAnexo?, conteudoTexto }
        await enviarRespostaMutation.mutateAsync({
          data: {
            tarefaId: selected.id,
            estudanteId: estudanteId,
            conteudoTexto: commentText || "",
            // caminhoAnexo null/undefined when no file
          },
        });
      }

      // Invalidate tarefas queries for the disciplina of the task
      try {
        // If getTarefasByDisciplinaQueryKey is exported from Kubb, prefer to use it:
        if (typeof getTarefasByDisciplinaQueryKey === "function") {
          const key = getTarefasByDisciplinaQueryKey(selected.disciplinaId);
          queryClient.invalidateQueries({ queryKey: key as unknown as any });
        } else {
          // fallback: invalidate all queries that contain '/tarefas/disciplina'
          queryClient.invalidateQueries({
            predicate: (query) =>
              JSON.stringify(query.queryKey).includes("/tarefas/disciplina"),
          });
        }
      } catch (e) {
        // ignore invalidation errors but log
        // console.warn("Failed to invalidate queries:", e);
      }

      setConfirmOpen(false);
      closeTask();
      alert("Entrega enviada com sucesso.");
    } catch (error: any) {
      const msg =
        error?.message ||
        JSON.stringify(error) ||
        "Falha ao enviar a entrega. Tente novamente.";
      alert(msg);
    }
  }

  // derived loading state
  const submitting =
    enviarRespostaMutation.isLoading || criarRespostaComUploadMutation.isLoading;

  // ------------------------
  // RENDER
  // ------------------------
  return (
    <Box sx={{ p: 4 }}>
      {/* Cabeçalho */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Box>
          <Typography variant="h4">Tarefas</Typography>
          <Typography color="text.secondary" variant="body2">
            Veja suas atividades e prazos
          </Typography>
        </Box>

        <TextField
          size="small"
          placeholder="Pesquisar tarefas"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" />
              </InputAdornment>
            ),
          }}
          sx={{ width: 360 }}
        />
      </Box>

      {/* Tabs */}
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
        <Tab label="Ativas" />
        <Tab label="Entregues" />
        <Tab label="Atrasadas" />
      </Tabs>

      {/* Lista */}
      {filtered.length === 0 ? (
        <Box
          sx={{
            p: 4,
            bgcolor: "background.paper",
            borderRadius: 1,
            textAlign: "center",
          }}
        >
          <Typography variant="body1" color="text.secondary">
            Nenhuma tarefa encontrada.
          </Typography>
        </Box>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {filtered.map((a) => (
            <Card key={a.id}>
              <CardHeader
                avatar={<Avatar>{a.teacher.charAt(0)}</Avatar>}
                title={a.title}
                subheader={`${new Date(a.dueDate).toLocaleString()} • ${
                  a.points
                } pts`}
                action={
                  <Chip
                    label={
                      a.status === "open"
                        ? "Aberta"
                        : a.status === "submitted"
                        ? "Entregue"
                        : "Atrasada"
                    }
                    color={
                      a.status === "open"
                        ? "primary"
                        : a.status === "submitted"
                        ? "success"
                        : "warning"
                    }
                    size="small"
                  />
                }
              />

              <CardContent>
                <Typography color="text.secondary">{a.description}</Typography>
              </CardContent>

              <Divider />

              <CardActions sx={{ justifyContent: "flex-end" }}>
                <Button size="small" onClick={() => openTask(a)}>
                  Abrir tarefa
                </Button>
              </CardActions>
            </Card>
          ))}
        </Box>
      )}

      {/* POPUP DE DETALHES + FORMULARIO DE ENTREGA */}
      <Dialog
        open={dialogOpen}
        onClose={closeTask}
        maxWidth="md"
        fullWidth
        PaperProps={{ sx: { p: 0 } }}
      >
        {selected && (
          <>
            {submitting && <LinearProgress />}

            <DialogTitle
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                pb: 2,
              }}
            >
              <Typography variant="h5">{selected.title}</Typography>
              <IconButton onClick={closeTask}>
                <CloseIcon />
              </IconButton>
            </DialogTitle>

            <DialogContent dividers sx={{ px: 4, py: 3 }}>
              <Chip
                label={
                  selected.status === "open"
                    ? "Aberta"
                    : selected.status === "submitted"
                    ? "Entregue"
                    : "Atrasada"
                }
                color={
                  selected.status === "open"
                    ? "primary"
                    : selected.status === "submitted"
                    ? "success"
                    : "warning"
                }
                sx={{ mb: 3 }}
              />

              <Typography variant="body1" sx={{ mb: 3 }}>
                {selected.description}
              </Typography>

              <Typography variant="body2" sx={{ mb: 3 }} color="text.secondary">
                Entrega até{" "}
                <strong>
                  {new Date(selected.dueDate).toLocaleString("pt-BR")}
                </strong>
              </Typography>

              <Typography variant="h6" sx={{ mb: 1 }}>
                Anexar arquivo (opcional)
              </Typography>

              <Button
                variant="outlined"
                component="label"
                startIcon={<UploadFileIcon />}
                sx={{ mb: 2 }}
                disabled={submitting}
              >
                {file ? file.name : "Selecionar arquivo"}
                <input
                  type="file"
                  hidden
                  onChange={(e) => {
                    const f = e.target.files?.[0] ?? null;
                    setFile(f);
                  }}
                />
              </Button>

              {file && (
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2">Arquivo selecionado: {file.name}</Typography>
                  <Button
                    size="small"
                    onClick={() => setFile(null)}
                    sx={{ mt: 1 }}
                  >
                    Remover arquivo
                  </Button>
                </Box>
              )}

              <Typography variant="h6" sx={{ mb: 1 }}>
                Comentários
              </Typography>

              <TextField
                multiline
                minRows={3}
                fullWidth
                placeholder="Escreva um comentário para o professor..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                disabled={submitting}
              />
            </DialogContent>

            <DialogActions sx={{ px: 4, py: 2 }}>
              <Button onClick={closeTask} disabled={submitting}>
                Cancelar
              </Button>

              <Button
                variant="contained"
                onClick={confirmEntrega}
                disabled={submitting}
              >
                Entregar Tarefa
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* POPUP CONFIRMAÇÃO */}
      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Confirmar entrega</DialogTitle>

        <DialogContent sx={{ py: 2 }}>
          <Typography>
            Tem certeza que deseja entregar esta tarefa agora?
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {file ? "Um arquivo será enviado junto à resposta." : "Nenhum arquivo será enviado."}
          </Typography>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setConfirmOpen(false)} disabled={submitting}>
            Cancelar
          </Button>

          <Button
            variant="contained"
            onClick={finalizarEntrega}
            disabled={submitting}
          >
            {submitting ? "Enviando..." : "Confirmar entrega"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Page;
