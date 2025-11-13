import { Box, Card, CardContent, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/educador/metricas")({
    component: EducadorMetricas,
});

export default function EducadorMetricas() {
    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                Métricas
            </Typography>
            <Card>
                <CardContent>
                    <Typography color="textSecondary">
                        Visualize métricas e estatísticas de suas turmas
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
