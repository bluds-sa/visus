import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";

function SkipLink() {
  return (
    <Box
      component="a"
      href="#conteudo"
      sx={{
        position: "absolute",
        left: -9999,
        top: "auto",
        width: 1,
        height: 1,
        overflow: "hidden",
        zIndex: -1,
        "&:focus": {
          position: "static",
          width: "auto",
          height: "auto",
          m: 1,
          px: 1,
          py: 0.5,
          bgcolor: "warning.light",
          color: "warning.contrastText",
          borderRadius: 1,
          zIndex: 1200,
        },
      }}
    >
      Pular para o conteúdo
    </Box>
  );
}

function Hero() {
  return (
    <Box
      component="section"
      sx={(t) => ({
        bgcolor: t.palette.background.paper,
        borderBottom: 1,
        borderColor: t.palette.divider,
        py: { xs: 6, md: 10 },
      })}
    >
      <Container maxWidth="lg">
        <Stack spacing={3}>
          <Typography variant="h3" fontWeight={700}>
            Comunicação acadêmica acessível para todos.
          </Typography>
          <Typography variant="h6" color="text.secondary" maxWidth={720}>
            Plataforma web para alunos, educadores e gestores, com foco
            em acessibilidade, alto contraste e navegação por teclado.
          </Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            <Button
              variant="contained"
              size="large"
              component={Link}
              to="/_public/cadastro"
            >
              Criar conta grátis
            </Button>
            <Button variant="outlined" size="large" component={Link} to="">
              Ver funcionalidades
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

function ValueProps() {
  const items = [
    {
      title: "Navegação por teclado",
      desc: "Ordem lógica de foco e indicadores visíveis em todos os componentes.",
    },
    {
      title: "Alto contraste",
      desc: "Temas claro/escuro e opção de contraste elevado baseados nos seus tokens.",
    },
    {
      title: "Conteúdos acessíveis",
      desc: "Textos claros, rótulos de campos e componentes com semântica correta.",
    },
  ];

  return (
    <Box component="section" sx={{ py: { xs: 6, md: 8 } }}>
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          {items.map((it) => (
            <Grid key={it.title} item xs={12} md={4}>
              <Card variant="outlined" sx={{ height: "100%" }}>
                <CardContent>
                  <Typography variant="h6" fontWeight={600} gutterBottom>
                    {it.title}
                  </Typography>
                  <Typography color="text.secondary">{it.desc}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

function FeatureBand({
  title,
  desc,
  reverse = false,
}: {
  title: string;
  desc: string;
  reverse?: boolean;
}) {
  return (
    <Box
      component="section"
      sx={(t) => ({
        py: { xs: 6, md: 10 },
        borderTop: 1,
        borderColor: t.palette.divider,
      })}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} alignItems="center">
          <Grid
            item
            xs={12}
            md={6}
            sx={{ order: { xs: reverse ? 2 : 1, md: 1 } }}
          >
            <Stack spacing={2}>
              <Typography variant="h4" fontWeight={700}>
                {title}
              </Typography>
              <Typography color="text.secondary">{desc}</Typography>
              <Stack direction="row" spacing={2}>
                <Button component={Link} to="/recursos" variant="outlined">
                  Ver recursos
                </Button>
                <Button component={Link} to="/_public/login" variant="text">
                  Entrar
                </Button>
              </Stack>
            </Stack>
          </Grid>

          <Grid
            item
            xs={12}
            md={6}
            sx={{ order: { xs: reverse ? 1 : 2, md: 2 } }}
          >
            <Box
              aria-hidden
              sx={(t) => ({
                width: "100%",
                height: 260,
                borderRadius: 2,
                bgcolor: t.palette.action.hover,
                border: 1,
                borderColor: t.palette.divider,
              })}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

function FinalCTA() {
  return (
    <Box
      component="section"
      sx={(t) => ({
        py: { xs: 6, md: 10 },
        borderTop: 1,
        borderColor: t.palette.divider,
        bgcolor: t.palette.background.paper,
      })}
    >
      <Container maxWidth="lg">
        <Stack spacing={2} alignItems="flex-start">
          <Typography variant="h4" fontWeight={700}>
            Pronto para começar?
          </Typography>
          <Typography color="text.secondary" maxWidth={720}>
            Crie sua conta e experimente uma experiência de comunicação pensada
            para acessibilidade desde o primeiro clique.
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button variant="contained" component={Link} to="/_public/cadastro">
              Criar conta
            </Button>
            <Button variant="outlined" component={Link} to="/_public/login">
              Entrar
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

function Home() {
  return (
    <>
      <SkipLink />
      <main id="conteudo">
        <Hero />
        <ValueProps />
        <FeatureBand
          title="Salas e mensagens acessíveis"
          desc="Organize conversas por turma, disciplina ou projeto, com componentes focáveis e atalhos de teclado."
        />
        <FeatureBand
          title="Aulas e materiais"
          desc="Agenda clara, envio de arquivos e conteúdos com rótulos e mensagens de erro descritivas."
          reverse
        />
        <FinalCTA />
      </main>
    </>
  );
}

export const Route = createFileRoute("/_public/")({
  component: Home,
});
