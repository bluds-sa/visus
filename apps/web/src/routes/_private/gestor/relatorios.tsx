import { Box, Card, CardContent, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/gestor/relatorios")({
    component: GestorRelatorios,
});

export default function GestorRelatorios() {
    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                Relatórios
            </Typography>
            <Card>
                <CardContent>
                    <Typography color="textSecondary">
                        Gere e visualize relatórios do sistema
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
