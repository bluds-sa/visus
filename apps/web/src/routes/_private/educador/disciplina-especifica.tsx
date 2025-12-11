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
} from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute(
    "/_private/educador/disciplina-especifica",
)({
    component: EducadorDisciplinaEspecificaPage,
});

// MOCKS ----------------------------------------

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

const mockEstudantes = [
    "Ana Souza",
    "Bruno Oliveira",
    "Carla Mendes",
    "Daniel Ribeiro",
];

const mockTarefas = [
    {
        id: "t1",
        titulo: "Lista de Exercícios 01",
        prazo: "2025-02-10",
        status: "Aberta",
    },
];

// COMPONENTE ----------------------------------------

function EducadorDisciplinaEspecificaPage() {
    const [tab, setTab] = useState(0);

    // Dialogs
    const [openPub, setOpenPub] = useState(false);
    const [openArq, setOpenArq] = useState(false);
    const [openTask, setOpenTask] = useState(false);
    const [openStudent, setOpenStudent] = useState(false);

    // Upload: somente 1 arquivo por vez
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

    return (
        <Box sx={{ p: 4 }}>
            {/* HEADER */}
            <Box sx={{ mb: 3 }}>
                <Typography variant="h4">Matemática – Álgebra I</Typography>
                <Typography color="text.secondary">
                    Seg/Qua 08:00 - 09:30
                </Typography>
            </Box>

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
                    <Button
                        variant="contained"
                        onClick={() => setOpenPub(true)}
                    >
                        Nova publicação
                    </Button>
                )}

                {tab === 1 && (
                    <Button
                        variant="contained"
                        onClick={() => setOpenArq(true)}
                    >
                        Enviar arquivo
                    </Button>
                )}

                {tab === 2 && (
                    <Button
                        variant="contained"
                        onClick={() => setOpenStudent(true)}
                    >
                        Adicionar estudante
                    </Button>
                )}

                {tab === 3 && (
                    <Button
                        variant="contained"
                        onClick={() => setOpenTask(true)}
                    >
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
                                <Typography variant="subtitle1">
                                    {arq.nome}
                                </Typography>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    {arq.tamanho}
                                </Typography>
                            </CardContent>
                        </Card>
                    ))}
                </Box>
            )}

            {/* ESTUDANTES */}
            {tab === 2 && (
                <List>
                    {mockEstudantes.map((nome, idx) => (
                        <ListItem key={idx}>
                            <ListItemAvatar>
                                <Avatar>{nome.charAt(0)}</Avatar>
                            </ListItemAvatar>
                            <ListItemText primary={nome} />
                        </ListItem>
                    ))}
                </List>
            )}

            {/* TAREFAS */}
            {tab === 3 && (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {mockTarefas.map((t) => (
                        <Card key={t.id}>
                            <CardHeader
                                title={t.titulo}
                                subheader={`Prazo: ${new Date(t.prazo).toLocaleDateString()}`}
                                action={
                                    <Chip label={t.status} color="primary" />
                                }
                            />
                        </Card>
                    ))}
                </Box>
            )}

            {/* ------------------ DIALOGS ------------------ */}

            {/* Nova publicação (com 1 arquivo opcional) */}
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
                                sx={{ ml: 1, mt: { xs: 1, sm: 0 } }}
                                label={`${pubFile.name} (${Math.round(pubFile.size / 1024)} KB)`}
                                onDelete={() => setPubFile(null)}
                            />
                        ) : (
                            <Typography
                                variant="caption"
                                color="text.secondary"
                                sx={{ display: "block", mt: 1 }}
                            >
                                Formatos: imagens, PDF, Office, TXT. (Máx. 1
                                arquivo)
                            </Typography>
                        )}
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={closePub}>Cancelar</Button>
                    {/* Se quiser permitir publicar sem arquivo, remova o "disabled" */}
                    <Button
                        variant="contained"
                        disabled={false /* pubFile === null */}
                    >
                        Publicar
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Enviar arquivo (apenas 1) */}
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
                            multiple // 👈 permite múltiplos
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
                            Você pode selecionar vários arquivos (imagens, PDF,
                            Office, TXT).
                        </Typography>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={closeArq}>Cancelar</Button>
                    <Button
                        variant="contained"
                        disabled={arqFiles.length === 0}
                        onClick={() => {
                            // TODO: enviar arqFiles via FormData
                            // const form = new FormData();
                            // arqFiles.forEach(f => form.append("files", f));
                            closeArq();
                        }}
                    >
                        Enviar
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Adicionar estudante */}
            <Dialog
                open={openStudent}
                onClose={() => setOpenStudent(false)}
                fullWidth
                maxWidth="sm"
            >
                <DialogTitle>Adicionar estudante</DialogTitle>
                <DialogContent sx={{ mt: 1 }}>
                    <TextField fullWidth placeholder="Nome do estudante" />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenStudent(false)}>
                        Cancelar
                    </Button>
                    <Button variant="contained">Adicionar</Button>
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
                    <TextField
                        fullWidth
                        multiline
                        rows={3}
                        placeholder="Descrição"
                    />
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
