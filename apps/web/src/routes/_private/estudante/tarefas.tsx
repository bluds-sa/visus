import AttachFileIcon from "@mui/icons-material/AttachFile";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import UploadFileIcon from "@mui/icons-material/UploadFile";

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
} from "@mui/material";

import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

export const Route = createFileRoute("/_private/estudante/tarefas")({
    component: EstudanteTarefas,
});

type Assignment = {
    id: string;
    title: string;
    description?: string;
    dueDate: string; // ISO
    points?: string;
    status: "open" | "submitted" | "late";
    teacher: string;
};

const sampleAssignments: Assignment[] = [
    {
        id: "a1",
        title: "Lista de Álgebra: Equações Lineares",
        description: "Resolva os exercícios 1-20 do capítulo 3.",
        dueDate: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3).toISOString(),
        points: "10 pts",
        status: "open",
        teacher: "Prof. João Silva",
    },
    {
        id: "a2",
        title: "Resenha: O Modernismo Brasileiro",
        description: "Escreva uma resenha de 500 palavras sobre o Modernismo.",
        dueDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
        points: "20 pts",
        status: "late",
        teacher: "Profa. Ana Costa",
    },
    {
        id: "a3",
        title: "Questionário: Ecossistemas",
        description: "Questionário online com 15 questões.",
        dueDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString(),
        points: "5 pts",
        status: "submitted",
        teacher: "Prof. Marcos Lima",
    },
];

export default function EstudanteTarefas() {
    const [query, setQuery] = useState("");
    const [tab, setTab] = useState(0);

    // Popup da tarefa
    const [selected, setSelected] = useState<Assignment | null>(null);
    const [dialogOpen, setDialogOpen] = useState(false);

    // Popup de confirmação
    const [confirmOpen, setConfirmOpen] = useState(false);

    function openTask(a: Assignment) {
        setSelected(a);
        setDialogOpen(true);
    }

    function closeTask() {
        setDialogOpen(false);
        setSelected(null);
    }

    function confirmEntrega() {
        setConfirmOpen(true);
    }

    function finalizarEntrega() {
        setConfirmOpen(false);
        closeTask();
        alert("Entrega concluída (mock) — pronto para integrar com o backend.");
    }

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return sampleAssignments.filter((a) => {
            if (
                q &&
                !`${a.title} ${a.description || ""} ${a.teacher}`
                    .toLowerCase()
                    .includes(q)
            )
                return false;

            if (tab === 0) return a.status === "open";
            if (tab === 1) return a.status === "submitted";
            if (tab === 2) return a.status === "late";
            return true;
        });
    }, [query, tab]);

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

                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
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
                                subheader={`${new Date(a.dueDate).toLocaleString()} • ${a.points || ""}`}
                                action={
                                    <Box
                                        sx={{
                                            display: "flex",
                                            flexDirection: "column",
                                            alignItems: "flex-end",
                                            gap: 1,
                                        }}
                                    >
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
                                        <IconButton
                                            aria-label="Abrir"
                                            onClick={() => openTask(a)}
                                        >
                                            Abrir
                                        </IconButton>
                                    </Box>
                                }
                            />

                            <CardContent>
                                <Typography color="text.secondary">
                                    {a.description}
                                </Typography>
                            </CardContent>

                            <Divider />

                            <CardActions sx={{ justifyContent: "flex-end" }}>
                                <Button
                                    size="small"
                                    onClick={() => openTask(a)}
                                >
                                    Abrir tarefa
                                </Button>
                            </CardActions>
                        </Card>
                    ))}
                </Box>
            )}

            {/* ------------------------------------------------- */}
            {/* POPUP DE DETALHES */}
            {/* ------------------------------------------------- */}

            <Dialog
                open={dialogOpen}
                onClose={closeTask}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    sx: {
                        p: 3, // <-- MAIS ESPAÇAMENTO
                    },
                }}
            >
                {selected && (
                    <>
                        <DialogTitle
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                pb: 2,
                            }}
                        >
                            <Typography variant="h5">
                                {selected.title}
                            </Typography>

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

                            <Typography
                                variant="body2"
                                sx={{ mb: 3 }}
                                color="text.secondary"
                            >
                                Entrega até{" "}
                                <strong>
                                    {new Date(selected.dueDate).toLocaleString(
                                        "pt-BR",
                                    )}
                                </strong>
                            </Typography>

                            <Typography variant="h6" sx={{ mb: 1 }}>
                                Anexar arquivos
                            </Typography>

                            <Button
                                variant="outlined"
                                component="label"
                                startIcon={<UploadFileIcon />}
                                sx={{ mb: 3 }}
                            >
                                Selecionar arquivos
                                <input type="file" hidden multiple />
                            </Button>

                            <Typography variant="h6" sx={{ mb: 1 }}>
                                Comentários
                            </Typography>

                            <TextField
                                multiline
                                minRows={3}
                                fullWidth
                                placeholder="Escreva um comentário para o professor..."
                            />
                        </DialogContent>

                        <DialogActions sx={{ px: 4, py: 2 }}>
                            <Button onClick={closeTask}>Cancelar</Button>

                            <Button
                                variant="contained"
                                onClick={confirmEntrega}
                            >
                                Entregar Tarefa
                            </Button>
                        </DialogActions>
                    </>
                )}
            </Dialog>

            {/* ------------------------------------------------- */}
            {/* POPUP DE CONFIRMAÇÃO */}
            {/* ------------------------------------------------- */}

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
                </DialogContent>

                <DialogActions sx={{ p: 2 }}>
                    <Button onClick={() => setConfirmOpen(false)}>
                        Cancelar
                    </Button>
                    <Button variant="contained" onClick={finalizarEntrega}>
                        Confirmar entrega
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
