import { Box, Card, CardContent, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/educador/correcao")({
    component: EducadorCorrecao,
});

export default function EducadorCorrecao() {
    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                Correção
            </Typography>
            <Card>
                <CardContent>
                    <Typography color="textSecondary">
                        Corrija atividades submetidas pelos estudantes
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
