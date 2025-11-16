import {
    Avatar,
    Box,
    Card,
    CardContent,
    CardHeader,
    Chip,
    Divider,
    List,
    ListItem,
    ListItemAvatar,
    ListItemText,
    Tab,
    Tabs,
    Typography,
} from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute(
    "/_private/estudante/disciplina-especifica",
)({
    component: DisciplinaEspecificaPage,
});

// MOCKS -----------------------------

const mockPublicacoes = [
    {
        id: 1,
        autor: "Prof. João Silva",
        conteudo:
            "Pessoal, não esqueçam de revisar a matéria de equações lineares.",
        data: "2025-02-01",
    },
    {
        id: 2,
        autor: "Prof. João Silva",
        conteudo:
            "A próxima avaliação será na semana que vem. Material já disponível.",
        data: "2025-02-03",
    },
];

const mockArquivos = [
    { id: 1, nome: "Lista 1 - Equações Lineares.pdf", tamanho: "450KB" },
    { id: 2, nome: "Slides - Aula 03.pptx", tamanho: "2.1MB" },
];

const mockEstudantes = [
    "Ana Souza",
    "Bruno Oliveira",
    "Carla Mendes",
    "Daniel Ribeiro",
    "Eduardo Lima",
];

const mockTarefas = [
    {
        id: "t1",
        titulo: "Lista de Exercícios 01",
        prazo: "2025-02-10",
        status: "Aberta",
    },
    {
        id: "t2",
        titulo: "Trabalho de Álgebra Linear",
        prazo: "2025-02-15",
        status: "Atrasada",
    },
];

// COMPONENTE -----------------------------

function DisciplinaEspecificaPage() {
    const [tab, setTab] = useState(0);

    return (
        <Box sx={{ p: 4 }}>
            {/* HEADER DA DISCIPLINA */}
            <Box sx={{ mb: 3 }}>
                <Typography variant="h4">Matemática – Álgebra I</Typography>
                <Typography color="text.secondary">
                    Prof. João Silva • Seg/Qua 08:00 - 09:30
                </Typography>
            </Box>

            {/* ABAS */}
            <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
                <Tab label="Publicações" />
                <Tab label="Arquivos" />
                <Tab label="Estudantes" />
                <Tab label="Atividades" />
            </Tabs>

            {/* CONTEÚDO DA ABA */}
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

            {tab === 3 && (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {mockTarefas.map((t) => (
                        <Card key={t.id}>
                            <CardHeader
                                title={t.titulo}
                                subheader={`Prazo: ${new Date(
                                    t.prazo,
                                ).toLocaleDateString()}`}
                                action={
                                    <Chip label={t.status} color="primary" />
                                }
                            />
                        </Card>
                    ))}
                </Box>
            )}
        </Box>
    );
}
