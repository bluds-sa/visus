import {
    Avatar,
    Box,
    Button,
    Card,
    CardActions,
    CardContent,
    Chip,
    Typography,
} from "@mui/material";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useAuth } from "../../../contexts/AuthContext";

export const Route = createFileRoute("/_private/estudante/")({
    component: EstudanteHome,
});

const sampleClasses = [
    { id: "matematica-1", title: "Matemática - Álgebra I" },
    { id: "historia-1", title: "História - Brasil Contemporâneo" },
    { id: "biologia-1", title: "Biologia - Ecologia" },
    { id: "portugues-1", title: "Português - Literatura" },
];

const sampleAssignments = [
    { id: "a1", title: "Lista de Álgebra", status: "open" },
    { id: "a2", title: "Resenha: Modernismo", status: "late" },
    { id: "a3", title: "Questionário: Ecossistemas", status: "submitted" },
];

export default function EstudanteHome() {
    const { user }  = useAuth()

    const totalClasses = sampleClasses.length;
    const assignmentsOpen = sampleAssignments.filter(
        (a) => a.status === "open",
    ).length;
    const assignmentsSubmitted = sampleAssignments.filter(
        (a) => a.status === "submitted",
    ).length;
    const assignmentsLate = sampleAssignments.filter(
        (a) => a.status === "late",
    ).length;

    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 2 }}>
                Bem-vindo, {user?.nome?.split(" ")[0] ?? "Aluno"}
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Resumo rápido das suas disciplinas e tarefas
            </Typography>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: 16,
                }}
            >
                <Card>
                    <CardContent>
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                            }}
                        >
                            <Avatar sx={{ bgcolor: "pink" }}>I</Avatar>
                            <Box>
                                <Typography variant="h6">
                                    Anúncios da Instituição
                                </Typography>
                            </Box>
                        </Box>

                        <Box
                            sx={{
                                mt: 2,
                                display: "flex",
                                gap: 2,
                                alignItems: "center",
                                flexWrap: "wrap",
                            }}
                        >
                            <Typography>
                                Bom dia alunos, não se esqueçam de que na
                                próxima semana teremos a semana de provas
                                finais. Estudem bastante e boa sorte a todos!
                            </Typography>
                        </Box>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent>
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                            }}
                        >
                            <Avatar sx={{ bgcolor: "primary.main" }}>D</Avatar>
                            <Box>
                                <Typography variant="h6">
                                    Disciplinas
                                </Typography>
                                <Typography color="text.secondary">
                                    Você está matriculado em {totalClasses}{" "}
                                    disciplinas
                                </Typography>
                            </Box>
                        </Box>

                        <Box
                            sx={{
                                mt: 2,
                                display: "flex",
                                gap: 1,
                                flexWrap: "wrap",
                            }}
                        >
                            {sampleClasses.slice(0, 4).map((c) => (
                                <Chip key={c.id} label={c.title} />
                            ))}
                        </Box>
                    </CardContent>
                    <CardActions>
                        <Button
                            component={Link}
                            to="/estudante/disciplinas"
                            size="small"
                        >
                            Ver disciplinas
                        </Button>
                    </CardActions>
                </Card>

                <Card>
                    <CardContent>
                        <Box
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                            }}
                        >
                            <Avatar sx={{ bgcolor: "secondary.main" }}>
                                T
                            </Avatar>
                            <Box>
                                <Typography variant="h6">Tarefas</Typography>
                                <Typography color="text.secondary">
                                    Resumo das suas tarefas
                                </Typography>
                            </Box>
                        </Box>

                        <Box
                            sx={{
                                mt: 2,
                                display: "flex",
                                gap: 2,
                                alignItems: "center",
                                flexWrap: "wrap",
                            }}
                        >
                            <Chip
                                label={`Abertas: ${assignmentsOpen}`}
                                color="primary"
                            />
                            <Chip
                                label={`Entregues: ${assignmentsSubmitted}`}
                                color="success"
                            />
                            <Chip
                                label={`Atrasadas: ${assignmentsLate}`}
                                color="warning"
                            />
                        </Box>
                    </CardContent>
                    <CardActions>
                        <Button
                            component={Link}
                            to="/estudante/tarefas"
                            size="small"
                        >
                            Ver tarefas
                        </Button>
                    </CardActions>
                </Card>
            </Box>
        </Box>
    );
}
