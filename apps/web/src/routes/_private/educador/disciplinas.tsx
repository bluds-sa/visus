import MoreVertIcon from "@mui/icons-material/MoreVert";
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
    IconButton,
    InputAdornment,
    TextField,
    Typography,
} from "@mui/material";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/educador/disciplinas")({
    component: EducadorDisciplinas,
});

// Exemplo de dados mockados
const myClasses = [
    {
        id: "matematica-1",
        title: "Matemática - Álgebra I",
        schedule: "Seg/Qua 08:00 - 09:30",
        assignments: 4,
        students: 32,
        color: "#4caf50",
    },
    {
        id: "historia-1",
        title: "História - Brasil Contemporâneo",
        schedule: "Ter/Qui 10:00 - 11:30",
        assignments: 2,
        students: 28,
        color: "#2196f3",
    },
    {
        id: "biologia-1",
        title: "Biologia - Ecologia",
        schedule: "Seg/Qua 13:00 - 14:30",
        assignments: 1,
        students: 30,
        color: "#ff9800",
    },
];

export default function EducadorDisciplinas() {
    return (
        <Box sx={{ p: 4 }}>
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                }}
            >
                <Box>
                    <Typography variant="h4">Minhas disciplinas</Typography>
                    <Typography color="text.secondary" variant="body2">
                        Disciplinas que você leciona
                    </Typography>
                </Box>

                <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                    <TextField
                        size="small"
                        placeholder="Pesquisar disciplinas"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon fontSize="small" />
                                </InputAdornment>
                            ),
                        }}
                        sx={{ width: 400 }}
                    />
                </Box>
                <Button component={Link} to="criar" variant="contained">
                    Nova disciplina
                </Button>
            </Box>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                    gap: 3,
                    mt: 2,
                }}
            >
                {myClasses.map((c) => (
                    <Card
                        key={c.id}
                        sx={{
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                        }}
                    >
                        <CardHeader
                            avatar={
                                <Avatar sx={{ bgcolor: c.color }}>
                                    {c.title.charAt(0)}
                                </Avatar>
                            }
                            action={
                                <IconButton aria-label="settings">
                                    <MoreVertIcon />
                                </IconButton>
                            }
                            title={c.title}
                        />

                        <CardContent sx={{ flex: 1 }}>
                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ mb: 1 }}
                            >
                                {c.schedule}
                            </Typography>

                            <Box
                                sx={{
                                    display: "flex",
                                    gap: 1,
                                    alignItems: "center",
                                    flexWrap: "wrap",
                                }}
                            >
                                <Chip
                                    label={`${c.assignments} tarefas`}
                                    size="small"
                                />
                                <Chip
                                    label={`${c.students} alunos`}
                                    size="small"
                                />
                            </Box>
                        </CardContent>

                        <CardActions>
                            <Button
                                size="small"
                                component={Link}
                                to={`/educador/disciplina-especifica`}
                                //to={`/educador/disciplinas/${c.id}`}
                            >
                                Acessar
                            </Button>
                        </CardActions>
                    </Card>
                ))}
            </Box>
        </Box>
    );
}
