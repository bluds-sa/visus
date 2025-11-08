import { Box, Button, Container, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/_public/")({
    component: Home,
    head: () => ({
        meta: [
            {
                title: "Visus - Início",
            },
        ],
    }),
});

function Home() {
    const CenterBox = styled(Box)({
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        width: "100%",
        margin: "0 auto",
    });
    const BottomBox = styled(Box)({});

    return (
        <Container maxWidth="lg">
            <CenterBox>
                <Typography variant="h4">
                    Gestão acadêmica acessível, simples e gratuita.
                </Typography>
                <Typography variant="h5">
                    Organize sua vida acadêmica com ferramentas pensadas para
                    todos - incluindo pessoas com baixa visão e cegas.
                </Typography>
                <Button
                    variant="contained"
                    sx={{ my: 6 }}
                    component={Link}
                    to="/cadastro"
                >
                    Cadastrar
                </Button>
            </CenterBox>
            <Box sx={{ my: 25 }}>
                <Typography variant="h4">
                    Nossa equipe é movida por um propósito claro: tornar a
                    educação mais acessível, inclusiva e organizada para todos.
                    Acreditamos que a tecnologia deve ser uma ponte, nunca uma
                    barreira, e que ferramentas acadêmicas precisam estar ao
                    alcance de cada estudante, independentemente de suas
                    limitações visuais ou condições socioeconômicas.
                </Typography>
            </Box>
            <Button></Button>
            <BottomBox></BottomBox>
        </Container>
    );
}
