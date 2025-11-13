import { Box, Card, CardContent, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/estudante/disciplinas")({
    component: EstudanteDisciplinas,
});

export default function EstudanteDisciplinas() {
    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                Disciplinas
            </Typography>
            <Card>
                <CardContent>
                    <Typography color="textSecondary">
                        Visualize suas disciplinas e conteúdos
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
