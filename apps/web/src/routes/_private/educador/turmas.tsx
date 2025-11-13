import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/educador/turmas")({
    component: EducadorTurmas,
});

export default function EducadorTurmas() {
    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                Turmas
            </Typography>
            <Card>
                <CardContent>
                    <Typography color="textSecondary">
                        Gerencie suas turmas aqui
                    </Typography>
                    <Button variant="contained" sx={{ mt: 2 }}>
                        Nova Turma
                    </Button>
                </CardContent>
            </Card>
        </Box>
    );
}
