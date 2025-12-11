// apps/web/src/routes/_private/educador/disciplinas/$disciplina.tsx
import AttachFileIcon from "@mui/icons-material/AttachFile";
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
} from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";

// Auth
import { useAuth } from "../../../../contexts/AuthContext";

// Kubb – disciplina + usuários da instituição
import {
  useGetEstudantesFromDisciplina,
  useAddEstudanteToDisciplina,
  useGetUsuariosFromInstituicao,
} from "@visus/api";

export const Route = createFileRoute(
  "/_private/educador/disciplinas/$disciplina",
)({
  component: EducadorDisciplinaEspecificaPage,
});

// MOCKS APENAS PARA OUTRAS ABAS ----------------------------------------

const mockPublicacoes = [
  {
    id: 1,
    autor: "Você",
    conteudo:
      "Bem-vindos à disciplina! Materiais da primeira aula já disponíveis.",
    data: "2025-02-01",
  },
];

const mockArquivos = [
  { id: 1, nome: "Plano de Aula - Semana 1.pdf", tamanho: "300KB" },
];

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

  // Dialogs
  const [openPub, setOpenPub] = useState(false);
  const [openArq, setOpenArq] = useState(false);
  const [openTask, setOpenTask] = useState(false);
  const [openStudent, setOpenStudent] = useState(false);

  // Upload publicações / arquivos
  const [pubFile, setPubFile] = useState<File | null>(null);
  const [arqFiles, setArqFiles] = useState<File[]>([]);

  const acceptTypes =
    "image/*,application/pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.txt";

  const handlePubFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] ?? null;
    setPubFile(f);
  };

  const closePub = () => {
    setPubFile(null);
    setOpenPub(false);
  };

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
      client: token
        ? {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        : undefined,
    },
  );

  const estudantes = (estudantesQuery.data ?? []) as Estudante[];

  // ---------------------------------------------
  // LISTA DE USUÁRIOS DA INSTITUIÇÃO (Kubb)
  // GET /instituicoes/{instituicaoId}/usuarios
  // ---------------------------------------------

  const instituicaoId = guessInstituicaoIdFromUser(user as any);

  const usuariosQuery = useGetUsuariosFromInstituicao(
    instituicaoId ?? 0,
    {
      query: {
        enabled: !!token && !!instituicaoId,
      },
      client: token
        ? {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        : undefined,
    },
  );

  // ---------------------------------------------
  // VINCULAR ESTUDANTE POR E-MAIL (somente Kubb)
  // ---------------------------------------------

  const [emailEstudante, setEmailEstudante] = useState("");
  const [addStudentError, setAddStudentError] = useState<string | null>(null);

  const addEstudanteMutation = useAddEstudanteToDisciplina({
    client: token
      ? {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      : undefined,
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
      console.error(error);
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
          <Button variant="contained" onClick={() => setOpenPub(true)}>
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

      {/* PUBLICAÇÕES */}
      {tab === 0 && (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {mockPublicacoes.map((p) => (
            <Card key={p.id}>
              <CardHeader
                avatar={<Avatar>{p.autor.charAt(0)}</Avatar>}
                title={p.autor}
                subheader={new Date(p.data).toLocaleString()}
              />
              <CardContent>
                <Typography>{p.conteudo}</Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* ARQUIVOS */}
      {tab === 1 && (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {mockArquivos.map((arq) => (
            <Card key={arq.id}>
              <CardContent>
                <Typography variant="subtitle1">{arq.nome}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {arq.tamanho}
                </Typography>
              </CardContent>
            </Card>
          ))}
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
            multiline
            rows={4}
            placeholder="Escreva sua publicação..."
          />

          <Box>
            <Button
              variant="outlined"
              component="label"
              startIcon={<AttachFileIcon />}
            >
              Escolher arquivo
              <input
                hidden
                type="file"
                accept={acceptTypes}
                onChange={handlePubFileChange}
              />
            </Button>

            {pubFile ? (
              <Chip
                sx={{ ml: 1, mt: { xs: 1, sm: 0 } }
                }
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
                Formatos: imagens, PDF, Office, TXT. (Máx. 1 arquivo)
              </Typography>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={closePub}>Cancelar</Button>
          <Button variant="contained" disabled={false}>
            Publicar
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
        </DialogContent>
        <DialogActions>
          <Button onClick={closeArq}>Cancelar</Button>
          <Button
            variant="contained"
            disabled={arqFiles.length === 0}
            onClick={() => {
              // se quiser, depois implementa upload real com outro endpoint do Kubb
              closeArq();
            }}
          >
            Enviar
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
