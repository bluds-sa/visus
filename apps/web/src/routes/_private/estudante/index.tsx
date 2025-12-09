import {
    Avatar,
    Box,
    Button,
    Card,
    CardActions,
    CardContent,
    Chip,
    Typography,
    useTheme,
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
    const { user }  = useAuth();
    const instituicao = user?.instituicao;
    const theme = useTheme(); 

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
            {!instituicao ? (
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        width: "100%",
                        height: "auto",
                        flexDirection: "column",
                    }}
                >
                    <Typography variant="h5">
                        Você não está vinculado a uma Instituição de Ensino
                    </Typography>

                    <Typography>
                        Por favor, entre em contato com o Gestor da sua Instituição
                    </Typography>
                </Box>
            ) : (
                <Box>
                    <Typography variant="h4" sx={{ mb: 2 }}>
                        Bem-vindo, {user?.nome?.split(" ")[0] ?? "Aluno"}
                    </Typography>

                    <Typography color="text.secondary" sx={{ mb: 3 }}>
                        Resumo rápido das suas disciplinas e tarefas
                    </Typography>
                </Box>

                // TODO: Criar cards quando o usuário estiver associado a uma Instituição de Ensino
            ) }
        </Box>
    );
}
