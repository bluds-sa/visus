import { Box, Button, Container, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { createFileRoute } from "@tanstack/react-router";
import logo from "../../assets/simple-logo.png";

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
        width: "50%",
        margin: "0 auto",
    });
    const TopBox = styled(Box)({
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        px: 2,
        flexDirection: "row",
    });
    const BottomBox = styled(Box)({});

    return (
        <Container maxWidth="lg" sx={{ mx: "27%" }}>
            <TopBox sx={{ marginTop: 10, marginBottom: 16 }}>
                <img src={logo} alt="logo"></img>
                <Button variant="contained">Entrar</Button>
            </TopBox>
            <CenterBox>
                <Typography variant="h2" sx={{ width: "160%" }}>
                    Gestão acadêmica acessível, simples e gratuita.
                </Typography>
                <Typography variant="h4">
                    Organize sua vida acadêmica com ferramentas pensadas para
                    todos - incluindo pessoas com baixa visão e cegas.
                </Typography>
                <Button variant="contained" sx={{ my: 6 }}>
                    Cadastrar
                </Button>
            </CenterBox>
            <Box sx={{ my: 25, height: "100vh" }}>
                <Typography variant="h4">
                    Nossa equipe é movida por um propósito claro: tornar a
                    educação mais acessível, inclusiva e organizada para todos.
                    Acreditamos que a tecnologia deve ser uma ponte, nunca uma
                    barreira, e que ferramentas acadêmicas precisam estar ao
                    alcance de cada estudante, independentemente de suas
                    limitações visuais ou condições socioeconômicas.
                </Typography>
                <Box>placeholder</Box>
            </Box>
            <Button></Button>
            <BottomBox></BottomBox>
        </Container>
    );
}
