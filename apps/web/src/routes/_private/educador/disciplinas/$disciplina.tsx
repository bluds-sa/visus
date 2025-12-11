// apps/web/src/routes/_private/educador/disciplinas/$disciplina.tsx
import AttachFileIcon from "@mui/icons-material/AttachFile";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Tab,
  Tabs,
  TextField,
  Typography,
  CircularProgress,
  Alert,
  IconButton,
} from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";

// Auth
import { useAuth } from "../../../../contexts/AuthContext";

// Kubb – disciplina + usuários da instituição + arquivos + publicações
import {
  useGetEstudantesFromDisciplina,
  useAddEstudanteToDisciplina,
  useGetUsuariosFromInstituicao,
  useListarArquivos,
  useUploadArquivo,
  useDeletarArquivo,
  useGetPublicacoes,
  useCreatePublicacao,
  useDeletePublicacao,
  useUpdatePublicacao,
} from "@visus/api";

export const Route = createFileRoute(
  "/_private/educador/disciplinas/$disciplina",
)({
  component: EducadorDisciplinaEspecificaPage,
});

// Base da API (backend Spring Boot)
// Em dev, Vite expõe import.meta.env.VITE_API_URL. Se não tiver, cai em http://localhost:8080
const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:8080";

// MOCKS APENAS PARA OUTRAS ABAS (tarefas) ----------------------------------------

const mockTarefas = [
  {
    id: "t1",
    titulo: "Lista de Exercícios 01",
    prazo: "2025-02-10",
    status: "Aberta",
  },
];

// Tipos (pra facilitar)
interface Estudante {
  id: number;
  nome: string;
  cpf: string;
  email: string;
  matricula: string;
  periodo: string;
  anoEscolar: string;
  telefone: string;
  genero: string;
  dataNascimento: string;
}

interface UsuarioInstituicao {
  id: number;
  nome: string;
  email: string;
  funcao: string;
}

interface Arquivo {
  id: number;
  nomeOriginal: string;
  caminho: string;
  dataEnvio: string;
  tipoMime: string;
  enviadoPor: string;
}

interface PublicacaoAutor {
  id: number;
  nome: string;
  email: string;
  matricula: string;
  titulo: string;
}

interface Publicacao {
  id: number;
  titulo: string;
  conteudo?: string | null;
  caminhoAnexo?: string | null;
  dataEnvio: string;
  autor?: PublicacaoAutor | null;
}

// Helpers --------------------------------------------------

function isEstudanteRole(funcao?: string | null): boolean {
  if (!funcao) return false;
  return funcao.toLowerCase().includes("estudante");
}

// tentativa pragmática de descobrir a instituição do user logado
function guessInstituicaoIdFromUser(user: any): number | null {
  if (!user) return null;

  const candidates = [
    user.instituicaoId,
    user.institutionId,
    user.instituicao?.id,
    user.institution?.id,
  ];

  const found = candidates.find(
    (v) => typeof v === "number" || typeof v === "string",
  );
  return found != null ? Number(found) : null;
}

// COMPONENTE ----------------------------------------

function EducadorDisciplinaEspecificaPage() {
  const [tab, setTab] = useState(0);

  // agora o param "disciplina" é o ID numérico da disciplina
  const { disciplina } = Route.useParams();
  const disciplinaIdNumber = Number(disciplina);
  const hasDisciplinaId = !Number.isNaN(disciplinaIdNumber);

  // nome opcional vindo da query (?nome=...)
  const { nome } = Route.useSearch() as { nome?: string };
  const nomeDisciplina =
    nome ??
    (hasDisciplinaId ? `Disciplina #${disciplinaIdNumber}` : "Disciplina");

  const horarioDisciplina = "Horário não definido"; // placeholder

  const { user, token } = useAuth();

  // Config padrão de cliente Kubb com Authorization (sem forçar Content-Type)
  const authClientConfig = token
    ? ({
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "*/*",
        },
      } as const)
    : undefined;

  // Dialogs
  const [openPub, setOpenPub] = useState(false);
  const [openEditPub, setOpenEditPub] = useState(false);
  const [openArq, setOpenArq] = useState(false);
  const [openTask, setOpenTask] = useState(false);
  const [openStudent, setOpenStudent] = useState(false);

  // PUBLICAÇÕES – estado do formulário / edição
  const [pubTitulo, setPubTitulo] = useState("");
  const [pubConteudo, setPubConteudo] = useState("");
  const [pubFile, setPubFile] = useState<File | null>(null);
  const [pubError, setPubError] = useState<string | null>(null);

  const [editingPub, setEditingPub] = useState<Publicacao | null>(null);
  const [editTitulo, setEditTitulo] = useState("");
  const [editConteudo, setEditConteudo] = useState("");
  const [editError, setEditError] = useState<string | null>(null);

  // ARQUIVOS – upload
  const [arqFiles, setArqFiles] = useState<File[]>([]);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const acceptTypes =
    "image/*,application/pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt";

  // handlers de publicação (arquivo opcional)
  const handlePubFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    setPubFile(f);
  };

  const handleOpenNovaPublicacao = () => {
    setPubTitulo("");
    setPubConteudo("");
    setPubFile(null);
    setPubError(null);
    setOpenPub(true);
  };

  const closePub = () => {
    setPubFile(null);
    setPubTitulo("");
    setPubConteudo("");
    setPubError(null);
    setOpenPub(false);
  };

  // arquivos (aba Arquivos)
  const handleArqFilesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const list = e.target.files ? Array.from(e.target.files) : [];
    setArqFiles(list);
  };

  const removeArqFile = (idx: number) => {
    setArqFiles((prev) => prev.filter((_, i) => i !== idx));
  };

  const closeArq = () => {
    setArqFiles([]);
    setOpenArq(false);
    setUploadError(null);
  };

  // ---------------------------------------------
  // PUBLICAÇÕES – /publicacoes/disciplina (Kubb)
  // ---------------------------------------------

  const publicacoesQuery = useGetPublicacoes(
    {
      // sim, o nome do parâmetro na API é "discplinaId" mesmo
      discplinaId: hasDisciplinaId ? disciplinaIdNumber : 0,
    } as any,
    {
      query: {
        enabled: hasDisciplinaId && !!token,
      },
      client: authClientConfig,
    },
  );

  const publicacoes = (publicacoesQuery.data ?? []) as Publicacao[];

  const createPublicacaoMutation = useCreatePublicacao({
    client: authClientConfig,
  });

  const deletePublicacaoMutation = useDeletePublicacao({
    client: authClientConfig,
  });

  const updatePublicacaoMutation = useUpdatePublicacao({
    client: authClientConfig,
  });

  const isCreatingPub = createPublicacaoMutation.isPending;
  const isUpdatingPub = updatePublicacaoMutation.isPending;
  const isDeletingPub = deletePublicacaoMutation.isPending;

  const getUsuarioIdFromUser = (): number | null => {
    const raw =
      (user as any)?.id ??
      (user as any)?.usuarioId ??
      (user as any)?.userId ??
      null;
    return raw != null ? Number(raw) : null;
  };

  const handleCreatePublicacao = async () => {
    try {
      setPubError(null);

      if (!token) {
        setPubError("Sessão expirada. Faça login novamente.");
        return;
      }

      if (!hasDisciplinaId) {
        setPubError(
          "Disciplina inválida (ID na URL está incorreto ou ausente).",
        );
        return;
      }

      const educadorId = getUsuarioIdFromUser();
      if (!educadorId) {
        setPubError("Não foi possível identificar o educador logado.");
        return;
      }

      const tituloFinal = pubTitulo.trim() || "Publicação sem título";
      const conteudoFinal = pubConteudo.trim() || "";

      // Por enquanto, usamos apenas o nome do arquivo como caminhoAnexo.
      // Se quiser, depois dá pra integrar com /arquivos/upload e salvar o caminho real.
      const caminhoAnexo = pubFile ? pubFile.name : undefined;

      await createPublicacaoMutation.mutateAsync({
        data: {
          titulo: tituloFinal,
          conteudo: conteudoFinal,
          caminhoAnexo,
          disciplinaId: disciplinaIdNumber,
          educadorId,
        },
      });

      await publicacoesQuery.refetch();
      closePub();
    } catch (error: any) {
      console.error("Erro ao criar publicação:", error);
      setPubError(
        error?.message ??
          "Erro ao criar publicação. Verifique os dados e tente novamente.",
      );
    }
  };

  const handleOpenEditPublicacao = (pub: Publicacao) => {
    setEditingPub(pub);
    setEditTitulo(pub.titulo ?? "");
    setEditConteudo(pub.conteudo ?? "");
    setEditError(null);
    setOpenEditPub(true);
  };

  const handleCloseEditPublicacao = () => {
    setOpenEditPub(false);
    setEditingPub(null);
    setEditTitulo("");
    setEditConteudo("");
    setEditError(null);
  };

  const handleUpdatePublicacao = async () => {
    if (!editingPub) return;

    try {
      setEditError(null);

      if (!token) {
        setEditError("Sessão expirada. Faça login novamente.");
        return;
      }

      const tituloFinal = editTitulo.trim() || editingPub.titulo;
      const conteudoFinal = editConteudo.trim() || editingPub.conteudo || "";

      await updatePublicacaoMutation.mutateAsync({
        publicacaoId: editingPub.id,
        data: {
          titulo: tituloFinal,
          conteudo: conteudoFinal,
          caminhoAnexo: editingPub.caminhoAnexo,
        },
      });

      await publicacoesQuery.refetch();
      handleCloseEditPublicacao();
    } catch (error: any) {
      console.error("Erro ao atualizar publicação:", error);
      setEditError(
        error?.message ??
          "Erro ao atualizar publicação. Verifique os dados e tente novamente.",
      );
    }
  };

  const handleDeletePublicacao = async (publicacaoId: number) => {
    try {
      if (!token) {
        // usamos o mesmo pattern de outras ações
        alert("Sessão expirada. Faça login novamente.");
        return;
      }

      await deletePublicacaoMutation.mutateAsync({ publicacaoId });
      await publicacoesQuery.refetch();
    } catch (error: any) {
      console.error("Erro ao deletar publicação:", error);
      // se quiser, podemos adicionar um estado de erro específico depois
    }
  };

  // ---------------------------------------------
  // ARQUIVOS – Kubb (listar, upload, deletar)
  // ---------------------------------------------

  const arquivosQuery = useListarArquivos(
    hasDisciplinaId ? disciplinaIdNumber : 0,
    {
      query: {
        enabled: hasDisciplinaId && !!token,
      },
      client: authClientConfig,
    },
  );

  const arquivos = (arquivosQuery.data ?? []) as Arquivo[];

  /**
   * Upload:
   * - Continuamos usando useUploadArquivo,
   * - Mas sobrescrevemos o mutationFn para fazer a requisição
   *   exatamente como o OkHttp/Postman (multipart/form-data + arquivo),
   *   apontando explicitamente para o backend (8080).
   */
  const uploadArquivoMutation = useUploadArquivo({
    mutation: {
      mutationFn: async ({ disciplinaId, data, params }) => {
        if (!token) {
          throw new Error("Sessão expirada. Faça login novamente.");
        }

        const formData = new FormData();

        // data.arquivo vem do mutateAsync({ data: { arquivo: file } })
        const file = (data as any)?.arquivo as File | Blob | null | undefined;
        if (!file) {
          throw new Error("Nenhum arquivo informado para upload.");
        }

        // campo "arquivo" como File, igual ao Postman
        formData.append("arquivo", file as Blob);

        const searchParams = new URLSearchParams();
        if (params?.descricao) {
          searchParams.set("descricao", params.descricao);
        }
        if (params?.usuarioId != null) {
          searchParams.set("usuarioId", String(params.usuarioId));
        }

        const base = API_BASE_URL.replace(/\/+$/, "");
        const url = `${base}/arquivos/upload/${disciplinaId}?${searchParams.toString()}`;

        const response = await fetch(url, {
          method: "POST",
          headers: {
            // NÃO seta Content-Type manualmente, o browser cuida do boundary
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        });

        if (!response.ok) {
          const text = await response.text().catch(() => "");
          throw new Error(
            text || `Erro ao enviar arquivo (status ${response.status})`,
          );
        }

        const contentType = response.headers.get("content-type") ?? "";
        if (contentType.includes("application/json")) {
          return (await response.json()) as any;
        }
        return (await response.text()) as any;
      },
    },
  });

  const deletarArquivoMutation = useDeletarArquivo({
    client: authClientConfig,
  });

  const isUploading = uploadArquivoMutation.isPending;

  const handleUploadFiles = async () => {
    try {
      setUploadError(null);

      if (!token) {
        setUploadError("Sessão expirada. Faça login novamente.");
        return;
      }

      if (!hasDisciplinaId) {
        setUploadError(
          "Disciplina inválida (ID na URL está incorreto ou ausente).",
        );
        return;
      }

      if (arqFiles.length === 0) {
        setUploadError("Selecione pelo menos um arquivo.");
        return;
      }

      const usuarioId = getUsuarioIdFromUser();

      if (!usuarioId) {
        setUploadError("Não foi possível identificar o usuário logado.");
        return;
      }

      // Para cada arquivo:
      // POST /arquivos/upload/{disciplinaId}?descricao={file.name}&usuarioId={usuarioId}
      // Body multipart: campo "arquivo" com o file
      for (const file of arqFiles) {
        await uploadArquivoMutation.mutateAsync({
          disciplinaId: disciplinaIdNumber,
          data: {
            arquivo: file as any,
          },
          params: {
            usuarioId,
            descricao: file.name,
          },
        });
      }

      // refresh da listagem de arquivos
      await arquivosQuery.refetch();

      // limpa e fecha
      setArqFiles([]);
      setOpenArq(false);
      setUploadError(null);
    } catch (error: any) {
      console.error("Erro ao enviar arquivo(s):", error);
      setUploadError(
        error?.message ?? "Erro ao enviar arquivo(s). Tente novamente.",
      );
    }
  };

  const handleDeleteArquivo = async (arquivoId: number) => {
    try {
      setDeleteError(null);

      if (!token) {
        setDeleteError("Sessão expirada. Faça login novamente.");
        return;
      }

      const usuarioId = getUsuarioIdFromUser();

      if (!usuarioId) {
        setDeleteError("Não foi possível identificar o usuário logado.");
        return;
      }

      await deletarArquivoMutation.mutateAsync({
        arquivoId,
        params: {
          usuarioId,
          isEducador: true, // educador pode deletar arquivos da disciplina
        },
      });

      await arquivosQuery.refetch();
    } catch (error: any) {
      console.error("Erro ao excluir arquivo:", error);
      setDeleteError(
        error?.message ?? "Erro ao excluir arquivo. Tente novamente.",
      );
    }
  };

  // ---------------------------------------------
  // ESTUDANTES – GET /disciplinas/{id}/estudantes (Kubb)
  // ---------------------------------------------

  const estudantesQuery = useGetEstudantesFromDisciplina(
    hasDisciplinaId ? disciplinaIdNumber : 0,
    {
      query: {
        enabled: hasDisciplinaId && !!token,
      },
      client: authClientConfig,
    },
  );

  const estudantes = (estudantesQuery.data ?? []) as Estudante[];

  // ---------------------------------------------
  // LISTA DE USUÁRIOS DA INSTITUIÇÃO (Kubb)
  // GET /instituicoes/{instituicaoId}/usuarios
  // ---------------------------------------------

  const instituicaoId = guessInstituicaoIdFromUser(user as any);

  const usuariosQuery = useGetUsuariosFromInstituicao(instituicaoId ?? 0, {
    query: {
      enabled: !!token && !!instituicaoId,
    },
    client: authClientConfig,
  });

  // ---------------------------------------------
  // VINCULAR ESTUDANTE POR E-MAIL (somente Kubb)
  // ---------------------------------------------

  const [emailEstudante, setEmailEstudante] = useState("");
  const [addStudentError, setAddStudentError] = useState<string | null>(null);

  const addEstudanteMutation = useAddEstudanteToDisciplina({
    client: authClientConfig,
  });

  const limparFormEstudante = () => {
    setEmailEstudante("");
    setAddStudentError(null);
  };

  const handleAddStudent = async () => {
    try {
      setAddStudentError(null);

      if (!token) {
        setAddStudentError("Sessão expirada. Faça login novamente.");
        return;
      }

      if (!hasDisciplinaId) {
        setAddStudentError(
          "Disciplina inválida (ID na URL está incorreto ou ausente).",
        );
        return;
      }

      const email = emailEstudante.trim().toLowerCase();
      if (!email) {
        setAddStudentError("Informe o e-mail do estudante.");
        return;
      }

      if (!instituicaoId) {
        setAddStudentError(
          "Não foi possível resolver a instituição do educador logado.",
        );
        return;
      }

      // 1) Garantir que temos a lista de usuários da instituição via React Query (Kubb)
      let lista: UsuarioInstituicao[] = [];

      if (!usuariosQuery.data) {
        const result = await usuariosQuery.refetch();
        if (result.error) {
          throw result.error;
        }
        lista = (result.data ?? []) as UsuarioInstituicao[];
      } else {
        lista = usuariosQuery.data as unknown as UsuarioInstituicao[];
      }

      if (!Array.isArray(lista) || lista.length === 0) {
        setAddStudentError(
          "Nenhum usuário encontrado na instituição para vincular.",
        );
        return;
      }

      // 2) Encontrar usuário com o e-mail digitado
      const encontrado = lista.find(
        (u) => u.email && u.email.toLowerCase() === email,
      );

      if (!encontrado) {
        setAddStudentError("Nenhum usuário com esse e-mail na instituição.");
        return;
      }

      // 3) Validar se é Estudante
      if (!isEstudanteRole(encontrado.funcao)) {
        setAddStudentError(
          "O usuário encontrado não é um Estudante. Só é possível vincular estudantes à disciplina.",
        );
        return;
      }

      // 4) Vincular estudante na disciplina (POST /disciplinas/{id}/estudantes via Kubb)
      await addEstudanteMutation.mutateAsync({
        id: disciplinaIdNumber,
        params: {
          estudanteId: Number(encontrado.id),
        },
      });

      // 5) Refrescar lista de estudantes da disciplina e fechar formulário
      await estudantesQuery.refetch();
      limparFormEstudante();
      setOpenStudent(false);
    } catch (error: any) {
      console.error("Erro ao vincular estudante:", error);
      setAddStudentError(
        error?.message ??
          "Erro ao vincular estudante. Verifique o e-mail e tente novamente.",
      );
    }
  };

  const isSavingStudent = addEstudanteMutation.isPending;

  // RENDER -------------------------------------------------

  return (
    <Box sx={{ p: 4 }}>
      {/* HEADER */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4">{nomeDisciplina}</Typography>
        <Typography color="text.secondary">{horarioDisciplina}</Typography>
      </Box>

      {/* AVISO CASO O ID DA DISCIPLINA VENHA ERRADO */}
      {!hasDisciplinaId && (
        <Alert severity="error" sx={{ mb: 2 }}>
          ID de disciplina inválido na URL. Verifique a navegação a partir da
          lista de disciplinas.
        </Alert>
      )}

      {/* ABAS */}
      <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
        <Tab label="Publicações" />
        <Tab label="Arquivos" />
        <Tab label="Estudantes" />
        <Tab label="Atividades" />
      </Tabs>

      {/* BOTÕES DE AÇÃO POR ABA */}
      <Box sx={{ mb: 3 }}>
        {tab === 0 && (
          <Button variant="contained" onClick={handleOpenNovaPublicacao}>
            Nova publicação
          </Button>
        )}

        {tab === 1 && (
          <Button variant="contained" onClick={() => setOpenArq(true)}>
            Enviar arquivo
          </Button>
        )}

        {tab === 2 && (
          <Button
            variant="contained"
            onClick={() => setOpenStudent(true)}
            disabled={!hasDisciplinaId}
          >
            Adicionar estudante
          </Button>
        )}

        {tab === 3 && (
          <Button variant="contained" onClick={() => setOpenTask(true)}>
            Criar atividade
          </Button>
        )}
      </Box>

      {/* PUBLICAÇÕES – INTEGRAÇÃO REAL */}
      {tab === 0 && (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {publicacoesQuery.isLoading && hasDisciplinaId && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
              <CircularProgress size={28} />
            </Box>
          )}

          {publicacoesQuery.isError &&
            hasDisciplinaId &&
            !publicacoesQuery.isLoading && (
              <Alert severity="error">
                Erro ao carregar publicações desta disciplina.
              </Alert>
            )}

          {hasDisciplinaId &&
            !publicacoesQuery.isLoading &&
            !publicacoesQuery.isError &&
            publicacoes.length === 0 && (
              <Typography color="text.secondary">
                Nenhuma publicação cadastrada nesta disciplina.
              </Typography>
            )}

          {hasDisciplinaId &&
            !publicacoesQuery.isLoading &&
            !publicacoesQuery.isError &&
            publicacoes.length > 0 && (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {publicacoes.map((p) => (
                  <Card key={p.id}>
                    <CardHeader
                      avatar={
                        <Avatar>
                          {p.autor?.nome
                            ? p.autor.nome.charAt(0).toUpperCase()
                            : "?"}
                        </Avatar>
                      }
                      title={p.titulo}
                      subheader={`Postado por ${
                        p.autor?.nome || "—"
                      } em ${new Date(p.dataEnvio).toLocaleString()}`}
                      action={
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <IconButton
                            aria-label="Editar publicação"
                            onClick={() => handleOpenEditPublicacao(p)}
                            disabled={isUpdatingPub}
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            aria-label="Excluir publicação"
                            onClick={() => handleDeletePublicacao(p.id)}
                            disabled={isDeletingPub}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Box>
                      }
                    />
                    <CardContent>
                      {p.conteudo && (
                        <Typography sx={{ mb: p.caminhoAnexo ? 1 : 0 }}>
                          {p.conteudo}
                        </Typography>
                      )}
                      {p.caminhoAnexo && (
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ fontStyle: "italic" }}
                        >
                          Anexo: {p.caminhoAnexo}
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </Box>
            )}
        </Box>
      )}

      {/* ARQUIVOS – INTEGRAÇÃO REAL */}
      {tab === 1 && (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {arquivosQuery.isLoading && hasDisciplinaId && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
              <CircularProgress size={28} />
            </Box>
          )}

          {arquivosQuery.isError &&
            hasDisciplinaId &&
            !arquivosQuery.isLoading && (
              <Alert severity="error">
                Erro ao carregar arquivos desta disciplina.
              </Alert>
            )}

          {deleteError && (
            <Alert
              severity="error"
              onClose={() => setDeleteError(null)}
              sx={{ mb: 1 }}
            >
              {deleteError}
            </Alert>
          )}

          {hasDisciplinaId &&
            !arquivosQuery.isLoading &&
            !arquivosQuery.isError &&
            arquivos.length === 0 && (
              <Typography color="text.secondary">
                Nenhum arquivo enviado para esta disciplina.
              </Typography>
            )}

          {hasDisciplinaId &&
            !arquivosQuery.isLoading &&
            !arquivosQuery.isError &&
            arquivos.length > 0 && (
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                {arquivos.map((arq) => (
                  <Card key={arq.id}>
                    <CardHeader
                      title={arq.nomeOriginal}
                      subheader={`Enviado por ${
                        arq.enviadoPor || "—"
                      } em ${new Date(arq.dataEnvio).toLocaleString()}`}
                      action={
                        <IconButton
                          aria-label="Excluir arquivo"
                          onClick={() => handleDeleteArquivo(arq.id)}
                          disabled={deletarArquivoMutation.isPending}
                        >
                          <DeleteIcon />
                        </IconButton>
                      }
                    />
                    <CardContent>
                      <Typography variant="body2" color="text.secondary">
                        {arq.tipoMime || "application/octet-stream"}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            )}
        </Box>
      )}

      {/* ESTUDANTES – INTEGRAÇÃO REAL */}
      {tab === 2 && (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {estudantesQuery.isLoading && hasDisciplinaId && (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
              <CircularProgress size={28} />
            </Box>
          )}

          {estudantesQuery.isError &&
            hasDisciplinaId &&
            !estudantesQuery.isLoading && (
              <Alert severity="error">
                Erro ao carregar estudantes desta disciplina.
              </Alert>
            )}

          {hasDisciplinaId &&
            !estudantesQuery.isLoading &&
            !estudantesQuery.isError &&
            estudantes.length === 0 && (
              <Typography color="text.secondary">
                Nenhum estudante matriculado nesta disciplina.
              </Typography>
            )}

          {hasDisciplinaId &&
            !estudantesQuery.isLoading &&
            !estudantesQuery.isError &&
            estudantes.length > 0 && (
              <List>
                {estudantes.map((e) => (
                  <ListItem key={e.id}>
                    <ListItemAvatar>
                      <Avatar>{e.nome.charAt(0)}</Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={e.nome}
                      secondary={
                        <>
                          <Typography
                            component="span"
                            variant="body2"
                            color="text.primary"
                          >
                            Matrícula: {e.matricula || "—"}
                          </Typography>
                          {` — ${e.email || "sem e-mail"}`}
                        </>
                      }
                    />
                  </ListItem>
                ))}
              </List>
            )}
        </Box>
      )}

      {/* TAREFAS */}
      {tab === 3 && (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {mockTarefas.map((t) => (
            <Card key={t.id}>
              <CardHeader
                title={t.titulo}
                subheader={`Prazo: ${new Date(
                  t.prazo,
                ).toLocaleDateString()}`}
                action={<Chip label={t.status} color="primary" />}
              />
            </Card>
          ))}
        </Box>
      )}

      {/* ------------------ DIALOGS ------------------ */}

      {/* Nova publicação */}
      <Dialog open={openPub} onClose={closePub} fullWidth maxWidth="sm">
        <DialogTitle>Nova publicação</DialogTitle>
        <DialogContent
          sx={{
            mt: 1,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <TextField
            fullWidth
            label="Título"
            value={pubTitulo}
            onChange={(e) => setPubTitulo(e.target.value)}
          />

          <TextField
            fullWidth
            multiline
            rows={4}
            label="Conteúdo"
            placeholder="Escreva sua publicação..."
            value={pubConteudo}
            onChange={(e) => setPubConteudo(e.target.value)}
          />

          <Box>
            <Button
              variant="outlined"
              component="label"
              startIcon={<AttachFileIcon />}
            >
              Escolher arquivo (opcional)
              <input
                hidden
                type="file"
                accept={acceptTypes}
                onChange={handlePubFileChange}
              />
            </Button>

            {pubFile ? (
              <Chip
                sx={{ ml: 1, mt: { xs: 1, sm: 0 } }}
                label={`${pubFile.name} (${Math.round(
                  pubFile.size / 1024,
                )} KB)`}
                onDelete={() => setPubFile(null)}
              />
            ) : (
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ display: "block", mt: 1 }}
              >
                Formatos: imagens, PDF, Office, TXT. (Máx. 1 arquivo – anexo
                opcional)
              </Typography>
            )}
          </Box>

          {pubError && (
            <Alert severity="error">
              {pubError}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={closePub}>Cancelar</Button>
          <Button
            variant="contained"
            onClick={handleCreatePublicacao}
            disabled={isCreatingPub || !hasDisciplinaId}
          >
            {isCreatingPub ? "Publicando..." : "Publicar"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Editar publicação */}
      <Dialog
        open={openEditPub}
        onClose={handleCloseEditPublicacao}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Editar publicação</DialogTitle>
        <DialogContent
          sx={{
            mt: 1,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <TextField
            fullWidth
            label="Título"
            value={editTitulo}
            onChange={(e) => setEditTitulo(e.target.value)}
          />

          <TextField
            fullWidth
            multiline
            rows={4}
            label="Conteúdo"
            value={editConteudo}
            onChange={(e) => setEditConteudo(e.target.value)}
          />

          {editingPub?.caminhoAnexo && (
            <Typography variant="body2" color="text.secondary">
              Anexo atual: {editingPub.caminhoAnexo}
            </Typography>
          )}

          {editError && (
            <Alert severity="error">
              {editError}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseEditPublicacao}>Cancelar</Button>
          <Button
            variant="contained"
            onClick={handleUpdatePublicacao}
            disabled={isUpdatingPub || !editingPub}
          >
            {isUpdatingPub ? "Salvando..." : "Salvar alterações"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Enviar arquivos */}
      <Dialog open={openArq} onClose={closeArq} fullWidth maxWidth="sm">
        <DialogTitle>Enviar arquivo</DialogTitle>
        <DialogContent sx={{ mt: 1 }}>
          <Button
            variant="outlined"
            component="label"
            startIcon={<AttachFileIcon />}
            sx={{ mr: 1 }}
          >
            Selecionar arquivo(s)
            <input
              hidden
              type="file"
              multiple
              accept={acceptTypes}
              onChange={handleArqFilesChange}
            />
          </Button>

          {arqFiles.length > 0 ? (
            <Box
              sx={{
                mt: 1,
                display: "flex",
                gap: 1,
                flexWrap: "wrap",
              }}
            >
              {arqFiles.map((f, i) => (
                <Chip
                  key={`${f.name}-${i}`}
                  label={`${f.name} (${Math.round(f.size / 1024)} KB)`}
                  onDelete={() => removeArqFile(i)}
                  sx={{ maxWidth: 320 }}
                />
              ))}
            </Box>
          ) : (
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ display: "block", mt: 1 }}
            >
              Você pode selecionar vários arquivos (imagens, PDF, Office, TXT).
            </Typography>
          )}

          {uploadError && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {uploadError}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={closeArq}>Cancelar</Button>
          <Button
            variant="contained"
            disabled={arqFiles.length === 0 || isUploading || !hasDisciplinaId}
            onClick={handleUploadFiles}
          >
            {isUploading ? "Enviando..." : "Enviar"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Vincular estudante por e-mail */}
      <Dialog
        open={openStudent}
        onClose={() => {
          setOpenStudent(false);
          limparFormEstudante();
        }}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Vincular estudante à disciplina</DialogTitle>
        <DialogContent
          sx={{
            mt: 1,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <TextField
            fullWidth
            type="email"
            label="E-mail do estudante"
            placeholder="exemplo@aluno.com"
            value={emailEstudante}
            onChange={(e) => setEmailEstudante(e.target.value)}
          />

          <Typography variant="body2" color="text.secondary">
            Digite o e-mail de um usuário já cadastrado como{" "}
            <strong>Estudante</strong> na instituição. Ele será vinculado a
            esta disciplina.
          </Typography>

          {addStudentError && (
            <Alert severity="error">{addStudentError}</Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setOpenStudent(false);
              limparFormEstudante();
            }}
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            onClick={handleAddStudent}
            disabled={isSavingStudent || !hasDisciplinaId}
          >
            {isSavingStudent ? "Vinculando..." : "Vincular estudante"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Nova tarefa */}
      <Dialog
        open={openTask}
        onClose={() => setOpenTask(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Criar atividade</DialogTitle>
        <DialogContent
          sx={{
            mt: 1,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <TextField fullWidth placeholder="Título da tarefa" />
          <TextField fullWidth multiline rows={3} placeholder="Descrição" />
          <TextField
            fullWidth
            type="date"
            label="Prazo"
            InputLabelProps={{ shrink: true }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenTask(false)}>Cancelar</Button>
          <Button variant="contained">Criar</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default EducadorDisciplinaEspecificaPage;
