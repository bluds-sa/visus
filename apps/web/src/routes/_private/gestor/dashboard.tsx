import { Box, Card, CardContent, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/gestor/dashboard")({
    component: GestorDashboard,
});

export default function GestorDashboard() {
    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                Dashboard
            </Typography>
            <Card>
                <CardContent>
                    <Typography color="textSecondary">
                        Visualize uma visão geral do sistema
                    </Typography>
                </CardContent>
            </Card>
        </Box>
    );
}
