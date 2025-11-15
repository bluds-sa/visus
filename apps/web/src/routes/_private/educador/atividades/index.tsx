import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/educador/atividades/")({
    component: EducadorAtividades,
});

export default function EducadorAtividades() {
    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                Atividades
            </Typography>
            <Card>
                <CardContent>
                    <Typography color="textSecondary">
                        Crie e gerencie atividades para suas turmas
                    </Typography>
                    <Button
                        component={Link}
                        to="criar"
                        variant="contained"
                        sx={{ mt: 2 }}
                    >
                        Nova Atividade
                    </Button>
                </CardContent>
            </Card>
        </Box>
    );
}
