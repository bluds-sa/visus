import { Box, Button, Card, CardContent, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/gestor/usuarios")({
    component: GestorUsuarios,
});

export default function GestorUsuarios() {
    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                Usuários
            </Typography>
            <Card>
                <CardContent>
                    <Typography color="textSecondary">
                        Gerencie os usuários do sistema
                    </Typography>
                    <Button variant="contained" sx={{ mt: 2 }}>
                        Novo Usuário
                    </Button>
                </CardContent>
            </Card>
        </Box>
    );
}
