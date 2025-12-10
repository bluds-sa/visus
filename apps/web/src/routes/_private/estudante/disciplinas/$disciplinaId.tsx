// visus/apps/web/src/routes/_private/estudante/disciplinas/$disciplinaId.tsx
import { createFileRoute } from "@tanstack/react-router";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardHeader,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Tab,
  Tabs,
  TextField,
  Typography,
  Tooltip,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import DeleteIcon from "@mui/icons-material/Delete";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import SearchIcon from "@mui/icons-material/Search";
import { useState, useMemo } from "react";

import { authStorage } from "../../../../lib/api/auth";

// hooks / types gerados pelo Kubb (@visus/api)
import {
  useGetPublicacoes,
  useGetPublicacoesSuspense,
  useGetPublicacoesQueryOptions,
  useGetPublicacoes as _useGetPublicacoes,
  useGetPublicacoesSuspense as _useGetPublicacoesSuspense,
  useGetTarefasByDisciplina,
  useListarArquivos,
  useUploadArquivo,
  useDeletarArquivo,
  useGetEstudantesFromDisciplina,
} from "@visus/api";

/**
 * Rota do arquivo (obrigatório)
 */
export const Route = createFileRoute(
  "/_private/estudante/disciplinas/$disciplinaId",
)({
  component: Page,
});

/**
 * Página da disciplina (parâmetro: disciplinaId)
 */
function Page() {
  // params via TanStack Router (file-route)
  const params = Route.useParams();
  const disciplinaId = Number(params.disciplinaId);

  const user = authStorage.getUser() as { id?: number; roles?: string } | null;
  const usuarioId = user?.id ?? undefined;
  const isEducador = !!(user?.roles && (user as any).roles === "EDUCADOR");

  // UI state
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadDesc, setUploadDesc] = useState("");
  const [fileDialogOpen, setFileDialogOpen] = useState(false);
  const [fileToUpload, setFileToUpload] = useState<File | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ id: number; nome?: string } | null>(null);

  // ------------------------
  // QUERIES (Kubb hooks)
  // ------------------------

  // publicacoes
  const publicacoesQuery = useGetPublicacoes(
    { disciplinaId: disciplinaId },
    { query: { enabled: !!disciplinaId } },
  );

  // arquivos
  const arquivosQuery = useListarArquivos(disciplinaId, {
    query: { enabled: !!disciplinaId },
  });

  // estudantes
  const estudantesQuery = useGetEstudantesFromDisciplina(disciplinaId, {
    query: { enabled: !!disciplinaId },
  });

  // tarefas
  const tarefasQuery = useGetTarefasByDisciplina(disciplinaId, {
    query: { enabled: !!disciplinaId },
  });

  // ------------------------
  // MUTATIONS
  // ------------------------
  const uploadMutation = useUploadArquivo();
  const deleteArquivoMutation = useDeletarArquivo();

  // ------------------------
  // HELPERS
  // ------------------------

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0] ?? null;
    setFileToUpload(f);
  }

  async function handleUpload() {
    if (!fileToUpload || !disciplinaId || !usuarioId) return;
    setUploading(true);

    try {
      // FormData para enviar arquivo (o client do Kubb espera buildFormData no lado do cliente)
      const formData = new FormData();
      // campo esperado pelo backend: "arquivo" (segundo swagger)
      formData.append("arquivo", fileToUpload, fileToUpload.name);

      // Se precisar enviar outros campos via form, adicione aqui (mas a rota de upload usa query params usuarioId e descricao)
      // Fazemos mutate com disciplinaId, data (FormData) e params (usuarioId, descricao)
      uploadMutation.mutate(
        {
          disciplinaId,
          data: formData as unknown as any, // a tipagem gerada espera o request body; FormData é aceito pelo client
          params: { usuarioId, descricao: uploadDesc ?? "" },
        },
        {
          onSuccess: () => {
            setFileToUpload(null);
            setUploadDesc("");
            setFileDialogOpen(false);
            // refetch arquivos
            arquivosQuery.refetch();
          },
          onError: (err: any) => {
            console.error("Upload erro:", err);
            // opcional: mostrar snackbar / toast
          },
          onSettled: () => setUploading(false),
        },
      );
    } catch (err) {
      console.error(err);
      setUploading(false);
    }
  }

  function handleConfirmDelete(id: number) {
    setConfirmDelete({ id });
  }

  function handleDelete() {
    if (!confirmDelete || !usuarioId) {
      setConfirmDelete(null);
      return;
    }

    deleteArquivoMutation.mutate(
      { arquivoId: confirmDelete.id, params: { usuarioId, isEducador: false } },
      {
        onSuccess: () => {
          arquivosQuery.refetch();
          setConfirmDelete(null);
        },
        onError: (e) => {
          console.error("Erro deletar:", e);
          setConfirmDelete(null);
        },
      },
    );
  }

  // filtragem simples por texto
  const filteredPublicacoes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const lista = publicacoesQuery.data ?? [];
    if (!q) return lista;
    // assumimos que publicacao tem titulo/conteudo — tratamos dinamicamente
    return (lista as any[]).filter((p) => {
      const s = `${p.titulo ?? ""} ${p.conteudo ?? ""} ${p.autor ?? ""}`.toLowerCase();
      return s.includes(q);
    });
  }, [publicacoesQuery.data, query]);

  const filteredArquivos = useMemo(() => {
    const q = query.trim().toLowerCase();
    const lista = arquivosQuery.data ?? [];
    if (!q) return lista;
    return (lista as any[]).filter((a) =>
      `${a.nomeOriginal ?? a.nome ?? ""}`.toLowerCase().includes(q),
    );
  }, [arquivosQuery.data, query]);

  const filteredEstudantes = useMemo(() => {
    const q = query.trim().toLowerCase();
    const lista = estudantesQuery.data ?? [];
    if (!q) return lista;
    return (lista as any[]).filter((s) => `${s.nome ?? s}`.toLowerCase().includes(q));
  }, [estudantesQuery.data, query]);

  const filteredTarefas = useMemo(() => {
    const q = query.trim().toLowerCase();
    const lista = tarefasQuery.data ?? [];
    if (!q) return lista;
    return (lista as any[]).filter((t) =>
      `${t.titulo ?? t.resumoConteudo ?? ""}`.toLowerCase().includes(q),
    );
  }, [tarefasQuery.data, query]);

  // ------------------------
  // RENDER
  // ------------------------
  return (
    <Box sx={{ p: 4 }}>
      {/* Header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Box>
          <Typography variant="h4">Disciplina</Typography>
          <Typography color="text.secondary" variant="body2">
            Visualize publicações, arquivos, estudantes e atividades
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <TextField
            size="small"
            placeholder="Pesquisar (publicações, arquivos, nomes...)"
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" />
                </InputAdornment>
              ),
            }}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            sx={{ width: 360 }}
          />

          <Button
            variant="outlined"
            startIcon={<UploadFileIcon />}
            onClick={() => setFileDialogOpen(true)}
          >
            Enviar arquivo
          </Button>
        </Box>
      </Box>

      {/* Tabs */}
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
        <Tab label="Publicações" />
        <Tab label="Arquivos" />
        <Tab label="Estudantes" />
        <Tab label="Atividades" />
      </Tabs>

      {/* Conteúdo das abas */}
      {tab === 0 && (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {publicacoesQuery.isLoading ? (
            <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
              <CircularProgress />
            </Box>
          ) : (filteredPublicacoes as any[]).length === 0 ? (
            <Card sx={{ p: 4 }}>
              <Typography color="text.secondary">Nenhuma publicação encontrada.</Typography>
            </Card>
          ) : (
            (filteredPublicacoes as any[]).map((p) => (
              <Card key={p.id}>
                <CardHeader
                  avatar={<Avatar>{(p.autor ?? "P").charAt(0)}</Avatar>}
                  action={
                    <Tooltip title="Opções">
                      <IconButton>
                        <MoreVertIcon />
                      </IconButton>
                    </Tooltip>
                  }
                  title={p.titulo ?? "Sem título"}
                  subheader={new Date(p.dataCriacao ?? p.data ?? Date.now()).toLocaleString()}
                />
                <CardContent>
                  <Typography>{p.conteudo ?? "-"}</Typography>
                  {p.caminhoAnexo ? (
                    <Box sx={{ mt: 2 }}>
                      <a href={p.caminhoAnexo} target="_blank" rel="noreferrer">
                        Ver anexo
                      </a>
                    </Box>
                  ) : null}
                </CardContent>
              </Card>
            ))
          )}
        </Box>
      )}

      {tab === 1 && (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {arquivosQuery.isLoading ? (
            <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
              <CircularProgress />
            </Box>
          ) : (filteredArquivos as any[]).length === 0 ? (
            <Card sx={{ p: 4 }}>
              <Typography color="text.secondary">Nenhum arquivo nesta disciplina.</Typography>
            </Card>
          ) : (
            (filteredArquivos as any[]).map((a) => (
              <Card key={a.id}>
                <CardHeader
                  avatar={<Avatar>{(a.enviadoPor ?? "A").charAt(0)}</Avatar>}
                  title={a.nomeOriginal ?? a.nome ?? "Arquivo"}
                  subheader={new Date(a.dataEnvio ?? Date.now()).toLocaleString()}
                  action={
                    <Box>
                      <IconButton
                        component="a"
                        href={a.caminho ?? `http://localhost:8080/arquivos/download/${a.id}`}
                        target="_blank"
                        rel="noreferrer"
                        title="Download"
                      >
                        <DownloadIcon />
                      </IconButton>

                      {/* somente permitir deletar se for o próprio usuário (backend valida) */}
                      <IconButton onClick={() => handleConfirmDelete(a.id)} title="Deletar">
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  }
                />
                <CardContent>
                  <Typography color="text.secondary">{a.tipoMime ?? ""}</Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: "flex-end" }}>
                  <Button
                    size="small"
                    component="a"
                    href={a.caminho ?? `http://localhost:8080/arquivos/download/${a.id}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Baixar
                  </Button>
                </CardActions>
              </Card>
            ))
          )}
        </Box>
      )}

      {tab === 2 && (
        <List>
          {estudantesQuery.isLoading ? (
            <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
              <CircularProgress />
            </Box>
          ) : (filteredEstudantes as any[]).length === 0 ? (
            <Card sx={{ p: 4 }}>
              <Typography color="text.secondary">Nenhum estudante matriculado nesta disciplina.</Typography>
            </Card>
          ) : (
            (filteredEstudantes as any[]).map((s: any, idx: number) => (
              <ListItem key={s.id ?? idx}>
                <ListItemAvatar>
                  <Avatar>{(s.nome ?? s).charAt(0)}</Avatar>
                </ListItemAvatar>
                <ListItemText primary={s.nome ?? s} secondary={s.matricula ?? ""} />
              </ListItem>
            ))
          )}
        </List>
      )}

      {tab === 3 && (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {tarefasQuery.isLoading ? (
            <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
              <CircularProgress />
            </Box>
          ) : (filteredTarefas as any[]).length === 0 ? (
            <Card sx={{ p: 4 }}>
              <Typography color="text.secondary">Nenhuma atividade nesta disciplina.</Typography>
            </Card>
          ) : (
            (filteredTarefas as any[]).map((t: any) => (
              <Card key={t.id}>
                <CardHeader
                  title={t.titulo ?? "Tarefa"}
                  subheader={`Prazo: ${t.dataExpiracao ? new Date(t.dataExpiracao).toLocaleString() : "-"}`}
                  action={<Chip label={t.valorTotal ? `${t.valorTotal} pts` : "—"} />}
                />
                <CardContent>
                  <Typography color="text.secondary">{t.resumoConteudo ?? ""}</Typography>
                </CardContent>
                <CardActions>
                  {/* Link para página de tarefas - se existir */}
                  <Button size="small" href={`/estudante/tarefas`}>Ver tarefas</Button>
                </CardActions>
              </Card>
            ))
          )}
        </Box>
      )}

      {/* DIALOG UPLOAD */}
      <Dialog open={fileDialogOpen} onClose={() => setFileDialogOpen(false)}>
        <DialogTitle>Enviar arquivo para a disciplina</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            <TextField
              label="Descrição (opcional)"
              size="small"
              value={uploadDesc}
              onChange={(e) => setUploadDesc(e.target.value)}
            />

            <Button variant="outlined" component="label" startIcon={<UploadFileIcon />}>
              Selecionar arquivo
              <input type="file" hidden onChange={handleFileChange} />
            </Button>

            {fileToUpload && (
              <Typography variant="body2">Arquivo: {fileToUpload.name} — {(fileToUpload.size / 1024).toFixed(1)} KB</Typography>
            )}
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setFileDialogOpen(false)}>Cancelar</Button>
          <Button
            variant="contained"
            onClick={handleUpload}
            disabled={!fileToUpload || uploading}
          >
            {uploading ? "Enviando..." : "Enviar"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* DIALOG CONFIRM DELETE */}
      <Dialog open={!!confirmDelete} onClose={() => setConfirmDelete(null)}>
        <DialogTitle>Confirmar exclusão</DialogTitle>
        <DialogContent>
          <Typography>Deseja excluir este arquivo?</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmDelete(null)}>Cancelar</Button>
          <Button color="error" variant="contained" onClick={handleDelete}>
            Excluir
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Page;
