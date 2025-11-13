import { Box, Card, CardContent, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/estudante/tarefas")({
    component: EstudanteTarefas,
});

export default function EstudanteTarefas() {
    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                Tarefas
            </Typography>
            <Card>
                <CardContent>
                    <Typography color="textSecondary">
                        Visualize e execute tarefas atribuídas
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
