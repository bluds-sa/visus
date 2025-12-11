// apps/web/src/routes/_private/estudante/disciplina-especifica.tsx
import AttachFileIcon from "@mui/icons-material/AttachFile";
import {
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    CardHeader,
    Chip,
    CircularProgress,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Tab,
    Tabs,
    Typography,
    Alert,
} from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";

// Auth
import { useAuth } from "../../../contexts/AuthContext";

// Kubb hooks
import {
    useGetEstudantesFromDisciplina,
    useListarArquivos,
    useGetPublicacoes,
} from "@visus/api";

export const Route = createFileRoute(
    "/_private/estudante/disciplina-especifica",
)({
    component: DisciplinaEspecificaPage,
});

// Base da API
const API_BASE_URL =
    import.meta.env.VITE_API_URL ?? "http://localhost:8080";

// Tipos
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

interface Arquivo {
    id: number;
    nomeOriginal: string;
    caminho: string;
    dataEnvio: string;
    tipoMime: string;
    enviadoPor: string;
}

interface Publicacao {
    id: number;
    titulo: string;
    conteudo?: string;
    caminhoAnexo?: string;
    dataEnvio: string;
    autor?: {
        id: number;
        nome: string;
        email: string;
        matricula: string;
        titulo: string;
    };
}

interface Tarefa {
    id: number;
    titulo: string;
    resumoConteudo?: string;
    dataCriacao?: string;
    dataExpiracao?: string;
    valorTotal?: number;
    educadorResponsavel?: string;
    disciplinaId: number;
}

// COMPONENTE -----------------------------

function DisciplinaEspecificaPage() {
    const [tab, setTab] = useState(0);

    // Get disciplina ID from route search params
    const { disciplinaId, nome } = Route.useSearch() as {
        disciplinaId?: string | number;
        nome?: string;
    };

    const disciplinaIdNumber = disciplinaId ? Number(disciplinaId) : 0;
    const hasDisciplinaId = disciplinaIdNumber > 0 && !Number.isNaN(disciplinaIdNumber);

    const nomeDisciplina = nome ?? (hasDisciplinaId ? `Disciplina #${disciplinaIdNumber}` : "Disciplina");

    const { token } = useAuth();

    const authClientConfig = token
        ? ({
              headers: {
                  Authorization: `Bearer ${token}`,
                  Accept: "*/*",
              },
          } as const)
        : undefined;

    const [downloadError, setDownloadError] = useState<string | null>(null);
    const [pubError, setPubError] = useState<string | null>(null);

    // ---------------------------------------------
    // ARQUIVOS – Kubb (apenas listar e download)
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

    const arquivos = React.useMemo(() => {
        const rawData = arquivosQuery.data;
        if (!rawData || !Array.isArray(rawData)) {
            return [];
        }
        return rawData as Arquivo[];
    }, [arquivosQuery.data]);

    const handleDownloadArquivo = async (arquivo: Arquivo) => {
        try {
            setDownloadError(null);

            if (!token) {
                setDownloadError("Sessão expirada. Faça login novamente.");
                return;
            }

            const base = API_BASE_URL.replace(/\/+$/, "");
            const url = `${base}/arquivos/download/${arquivo.id}`;

            const response = await fetch(url, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                throw new Error(
                    `Erro ao baixar arquivo (status ${response.status}). Verifique suas permissões.`,
                );
            }

            const blob = await response.blob();
            const blobUrl = URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = blobUrl;
            link.download = arquivo.nomeOriginal || "arquivo";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(blobUrl);
        } catch (error: any) {
            console.error("Erro ao baixar arquivo:", error);
            setDownloadError(
                error?.message ?? "Erro ao baixar arquivo. Tente novamente.",
            );
        }
    };

    // ---------------------------------------------
    // PUBLICAÇÕES
    // ---------------------------------------------

    const publicacoesQuery = useGetPublicacoes(
        { discplinaId: hasDisciplinaId ? disciplinaIdNumber : 0 },
        {
            query: {
                enabled: hasDisciplinaId && !!token,
            },
            client: authClientConfig,
        },
    );

    const publicacoes = React.useMemo(() => {
        const rawData = publicacoesQuery.data;
        if (!rawData || !Array.isArray(rawData)) {
            return [];
        }
        return rawData as Publicacao[];
    }, [publicacoesQuery.data]);

    const handleOpenAnexo = async (caminhoAnexo?: string | null) => {
        try {
            setPubError(null);

            if (!caminhoAnexo) {
                setPubError("Publicação não possui anexo.");
                return;
            }

            if (!token) {
                setPubError("Sessão expirada. Faça login novamente.");
                return;
            }

            const trimmed = caminhoAnexo.trim();
            if (!trimmed) {
                setPubError("Caminho do anexo inválido.");
                return;
            }

            // Extract arquivo ID from path like "/arquivos/download/123"
            const arquivoIdMatch = trimmed.match(/\/arquivos\/download\/(\d+)/);
            let filename = "anexo";
            
            if (arquivoIdMatch && arquivoIdMatch[1]) {
                const arquivoId = Number(arquivoIdMatch[1]);
                // Try to find the arquivo in our list to get the original name
                const arquivo = arquivos.find(a => a.id === arquivoId);
                if (arquivo && arquivo.nomeOriginal) {
                    filename = arquivo.nomeOriginal;
                }
            }

            let url: string;
            if (/^https?:\/\//i.test(trimmed)) {
                url = trimmed;
            } else {
                const base = API_BASE_URL.replace(/\/+$/, "");
                const path = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
                url = `${base}${path}`;
            }

            const response = await fetch(url, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                throw new Error(
                    `Erro ao baixar anexo (status ${response.status}). Verifique suas permissões.`,
                );
            }

            // Try to get filename from Content-Disposition header if we don't have it yet
            if (filename === "anexo") {
                const contentDisposition = response.headers.get("content-disposition");
                if (contentDisposition) {
                    const filenameMatch = contentDisposition.match(/filename[^;=\n]*=(['"]?)([^'"\n]*)\1/);
                    if (filenameMatch && filenameMatch[2]) {
                        filename = decodeURIComponent(filenameMatch[2]);
                    }
                }
            }

            const blob = await response.blob();
            const contentType = blob.type || response.headers.get("content-type") || "";

            // If still no extension, add one based on content type
            if (!filename.includes(".")) {
                const extensionMap: Record<string, string> = {
                    "image/jpeg": ".jpg",
                    "image/jpg": ".jpg",
                    "image/png": ".png",
                    "image/gif": ".gif",
                    "image/webp": ".webp",
                    "image/svg+xml": ".svg",
                    "application/pdf": ".pdf",
                    "application/msword": ".doc",
                    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
                    "application/vnd.ms-excel": ".xls",
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": ".xlsx",
                    "application/vnd.ms-powerpoint": ".ppt",
                    "application/vnd.openxmlformats-officedocument.presentationml.presentation": ".pptx",
                    "text/plain": ".txt",
                    "application/zip": ".zip",
                };
                const extension = extensionMap[contentType];
                if (extension) {
                    filename += extension;
                }
            }

            const blobUrl = URL.createObjectURL(blob);

            // For images, try to open in new tab; otherwise download
            if (contentType.startsWith("image/")) {
                const win = window.open(blobUrl, "_blank", "noopener,noreferrer");
                if (!win) {
                    // Fallback to download if popup blocked
                    const link = document.createElement("a");
                    link.href = blobUrl;
                    link.download = filename;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    URL.revokeObjectURL(blobUrl);
                }
            } else {
                // For non-images, download directly
                const link = document.createElement("a");
                link.href = blobUrl;
                link.download = filename;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                URL.revokeObjectURL(blobUrl);
            }
        } catch (error: any) {
            console.error("Erro ao abrir anexo:", error);
            setPubError(
                error?.message ?? "Erro ao abrir anexo. Tente novamente mais tarde.",
            );
        }
    };

    // ---------------------------------------------
    // ESTUDANTES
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

    const estudantes = React.useMemo(() => {
        const rawData = estudantesQuery.data;
        if (!rawData || !Array.isArray(rawData)) {
            return [];
        }
        return rawData as Estudante[];
    }, [estudantesQuery.data]);

    // ---------------------------------------------
    // TAREFAS / ATIVIDADES
    // ---------------------------------------------

    const tarefasQuery = useQuery<Tarefa[]>({
        queryKey: ["tarefas", disciplinaIdNumber],
        enabled: hasDisciplinaId && !!token,
        queryFn: async () => {
            if (!token) {
                throw new Error("Sessão expirada. Faça login novamente.");
            }
            if (!hasDisciplinaId) {
                throw new Error("ID da disciplina inválido.");
            }

            const base = API_BASE_URL.replace(/\/+$/, "");
            const url = `${base}/tarefas/disciplina/${disciplinaIdNumber}`;

            const response = await fetch(url, {
                method: "GET",
                headers: {
                    Accept: "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!response.ok) {
                const text = await response.text().catch(() => "");
                throw new Error(
                    text || `Erro ao buscar atividades (status ${response.status})`,
                );
            }

            const data = await response.json();
            return Array.isArray(data) ? data : [];
        },
    });

    const tarefas = tarefasQuery.data ?? [];

    return (
        <Box sx={{ p: 4 }}>
            {/* HEADER DA DISCIPLINA */}
            <Box sx={{ mb: 3 }}>
                <Typography variant="h4">{nomeDisciplina}</Typography>
                <Typography color="text.secondary">
                    Visualização da disciplina
                </Typography>
            </Box>

            {/* ABAS */}
            <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
                <Tab label="Publicações" />
                <Tab label="Arquivos" />
                <Tab label="Estudantes" />
                <Tab label="Atividades" />
            </Tabs>

            {/* PUBLICAÇÕES */}
            {tab === 0 && (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {publicacoesQuery.isLoading && hasDisciplinaId && (
                        <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                            <CircularProgress size={28} />
                        </Box>
                    )}

                    {publicacoesQuery.isError && hasDisciplinaId && !publicacoesQuery.isLoading && (
                        <Alert severity="error">
                            Erro ao carregar publicações desta disciplina.
                        </Alert>
                    )}

                    {pubError && (
                        <Alert severity="error" onClose={() => setPubError(null)} sx={{ mb: 1 }}>
                            {pubError}
                        </Alert>
                    )}

                    {hasDisciplinaId &&
                        !publicacoesQuery.isLoading &&
                        !publicacoesQuery.isError &&
                        publicacoes.length === 0 && (
                            <Typography color="text.secondary">
                                Nenhuma publicação nesta disciplina.
                            </Typography>
                        )}

                    {hasDisciplinaId &&
                        !publicacoesQuery.isLoading &&
                        !publicacoesQuery.isError &&
                        publicacoes.length > 0 && (
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                                {publicacoes.map((pub) => {
                                    const autorNome = pub.autor?.nome || "Autor desconhecido";
                                    const dataEnvio = pub.dataEnvio
                                        ? new Date(pub.dataEnvio).toLocaleString()
                                        : "Data desconhecida";

                                    return (
                                        <Card key={pub.id}>
                                            <CardHeader
                                                avatar={<Avatar>{autorNome.charAt(0)}</Avatar>}
                                                title={pub.titulo || "Sem título"}
                                                subheader={`${autorNome} • ${dataEnvio}`}
                                            />
                                            <CardContent>
                                                <Typography variant="body1" sx={{ mb: 2 }}>
                                                    {pub.conteudo || "Sem conteúdo."}
                                                </Typography>

                                                {pub.caminhoAnexo && (
                                                    <Button
                                                        size="small"
                                                        variant="outlined"
                                                        startIcon={<AttachFileIcon />}
                                                        onClick={() => handleOpenAnexo(pub.caminhoAnexo)}
                                                    >
                                                        Abrir anexo
                                                    </Button>
                                                )}
                                            </CardContent>
                                        </Card>
                                    );
                                })}
                            </Box>
                        )}
                </Box>
            )}

            {/* ARQUIVOS */}
            {tab === 1 && (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {arquivosQuery.isLoading && hasDisciplinaId && (
                        <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                            <CircularProgress size={28} />
                        </Box>
                    )}

                    {arquivosQuery.isError && hasDisciplinaId && !arquivosQuery.isLoading && (
                        <Alert severity="error">
                            Erro ao carregar arquivos desta disciplina.
                        </Alert>
                    )}

                    {downloadError && (
                        <Alert severity="error" onClose={() => setDownloadError(null)} sx={{ mb: 1 }}>
                            {downloadError}
                        </Alert>
                    )}

                    {hasDisciplinaId &&
                        !arquivosQuery.isLoading &&
                        !arquivosQuery.isError &&
                        arquivos.length === 0 && (
                            <Typography color="text.secondary">
                                Nenhum arquivo nesta disciplina.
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
                                            subheader={`Enviado por ${arq.enviadoPor || "—"} em ${new Date(
                                                arq.dataEnvio,
                                            ).toLocaleString()}`}
                                        />
                                        <CardContent
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "space-between",
                                                gap: 2,
                                                flexWrap: "wrap",
                                            }}
                                        >
                                            <Typography variant="body2" color="text.secondary">
                                                {arq.tipoMime || "application/octet-stream"}
                                            </Typography>

                                            <Button
                                                size="small"
                                                variant="outlined"
                                                startIcon={<AttachFileIcon />}
                                                onClick={() => handleDownloadArquivo(arq)}
                                            >
                                                Baixar arquivo
                                            </Button>
                                        </CardContent>
                                    </Card>
                                ))}
                            </Box>
                        )}
                </Box>
            )}

            {/* ESTUDANTES */}
            {tab === 2 && (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {estudantesQuery.isLoading && hasDisciplinaId && (
                        <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                            <CircularProgress size={28} />
                        </Box>
                    )}

                    {estudantesQuery.isError && hasDisciplinaId && !estudantesQuery.isLoading && (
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

            {/* ATIVIDADES (TAREFAS) */}
            {tab === 3 && (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {tarefasQuery.isLoading && hasDisciplinaId && (
                        <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
                            <CircularProgress size={28} />
                        </Box>
                    )}

                    {tarefasQuery.isError && hasDisciplinaId && !tarefasQuery.isLoading && (
                        <Alert severity="error">
                            Erro ao carregar atividades desta disciplina.
                        </Alert>
                    )}

                    {hasDisciplinaId &&
                        !tarefasQuery.isLoading &&
                        !tarefasQuery.isError &&
                        tarefas.length === 0 && (
                            <Typography color="text.secondary">
                                Nenhuma atividade criada para esta disciplina.
                            </Typography>
                        )}

                    {hasDisciplinaId &&
                        !tarefasQuery.isLoading &&
                        !tarefasQuery.isError &&
                        tarefas.length > 0 && (
                            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                                {tarefas.map((t) => {
                                    const expiracao = t.dataExpiracao ? new Date(t.dataExpiracao) : null;
                                    const agora = new Date();
                                    const status = expiracao && expiracao < agora ? "Encerrada" : "Aberta";

                                    return (
                                        <Card key={t.id}>
                                            <CardHeader
                                                title={t.titulo}
                                                subheader={`Prazo: ${
                                                    expiracao ? expiracao.toLocaleDateString() : "Sem prazo"
                                                } • Valor: ${
                                                    t.valorTotal != null
                                                        ? t.valorTotal.toLocaleString("pt-BR", {
                                                              maximumFractionDigits: 2,
                                                          })
                                                        : "-"
                                                } pts`}
                                                action={
                                                    <Chip
                                                        label={status}
                                                        color={status === "Aberta" ? "primary" : "default"}
                                                    />
                                                }
                                            />
                                            <CardContent>
                                                <Typography variant="body2" color="text.secondary">
                                                    {t.resumoConteudo || "Sem descrição."}
                                                </Typography>
                                            </CardContent>
                                        </Card>
                                    );
                                })}
                            </Box>
                        )}
                </Box>
            )}
        </Box>
    );
}
