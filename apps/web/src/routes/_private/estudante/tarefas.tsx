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
    Divider,
    IconButton,
    InputAdornment,
    Tab,
    Tabs,
    TextField,
    Typography,
} from "@mui/material";
import { createFileRoute, Link } from "@tanstack/react-router";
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
    const [tab, setTab] = useState(0); // 0: Ativas, 1: Entregues, 2: Atrasadas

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

            <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}>
                <Tab label={`Ativas`} />
                <Tab label={`Entregues`} />
                <Tab label={`Atrasadas`} />
            </Tabs>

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
                                            component={Link}
                                            to={`/estudante/tarefas/${a.id}`}
                                            aria-label="Abrir"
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
                                    component={Link}
                                    to={`/estudante/tarefas/${a.id}`}
                                >
                                    Abrir tarefa
                                </Button>
                            </CardActions>
                        </Card>
                    ))}
                </Box>
            )}
        </Box>
    );
}
