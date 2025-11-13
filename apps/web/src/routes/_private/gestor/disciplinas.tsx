import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/gestor/disciplinas")({
    component: GestorDisciplinas,
});

export default function GestorDisciplinas() {
    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                Disciplinas
            </Typography>
            <Card>
                <CardContent>
                    <Typography color="textSecondary">
                        Gerencie as disciplinas do sistema
                    </Typography>
                    <Button variant="contained" sx={{ mt: 2 }}>
                        Nova Disciplina
                    </Button>
                </CardContent>
            </Card>
        </Box>
    );
}
