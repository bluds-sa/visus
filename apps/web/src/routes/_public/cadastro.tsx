// apps/web/src/routes/cadastro.tsx

import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import {
    Box,
    Button,
    ButtonGroup,
    ClickAwayListener,
    Container,
    Grow,
    IconButton,
    InputAdornment,
    MenuItem,
    MenuList,
    Paper,
    Popper,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";

type Perfil = "Aluno" | "Educador" | "Gestor";
const perfis: Perfil[] = ["Aluno", "Educador", "Gestor"];

function PerfilSplitButton({
    value,
    onChange,
    label = "Selecionar perfil",
}: {
    value: Perfil;
    onChange: (perfil: Perfil) => void;
    label?: string;
}) {
    const [open, setOpen] = useState(false);
    const anchorRef = useRef<HTMLDivElement>(null);
    const selectedIndex = useMemo(
        () => perfis.findIndex((p) => p === value),
        [value],
    );

    const handleToggle = () => setOpen((prev) => !prev);
    const handleClose = (event: Event) => {
        if (anchorRef.current?.contains(event.target as HTMLElement)) return;
        setOpen(false);
    };

    const handleItemClick = (_: unknown, index: number) => {
        onChange(perfis[index]);
        setOpen(false);
    };

    return (
        <>
            <ButtonGroup
                variant="contained"
                ref={anchorRef}
                aria-label="Selecionar perfil de cadastro"
            >
                <Button
                    onClick={() => setOpen(false)}
                    aria-label={`${label}: ${perfis[selectedIndex]}`}
                    sx={{ textTransform: "none" }}
                >
                    {perfis[selectedIndex]}
                </Button>
                <Button
                    size="small"
                    aria-controls={open ? "perfil-menu" : undefined}
                    aria-expanded={open ? "true" : undefined}
                    aria-haspopup="menu"
                    aria-label={label}
                    onClick={handleToggle}
                >
                    <ArrowDropDownIcon />
                </Button>
            </ButtonGroup>

            <Popper
                sx={{ zIndex: 1200 }}
                open={open}
                anchorEl={anchorRef.current}
                role={undefined}
                transition
                disablePortal
            >
                {({ TransitionProps, placement }) => (
                    <Grow
                        {...TransitionProps}
                        style={{
                            transformOrigin:
                                placement === "bottom"
                                    ? "center top"
                                    : "center bottom",
                        }}
                    >
                        <Paper>
                            <ClickAwayListener onClickAway={handleClose}>
                                <MenuList id="perfil-menu" autoFocusItem>
                                    {perfis.map((option, index) => (
                                        <MenuItem
                                            key={option}
                                            selected={index === selectedIndex}
                                            onClick={(e) =>
                                                handleItemClick(e, index)
                                            }
                                        >
                                            {option}
                                        </MenuItem>
                                    ))}
                                </MenuList>
                            </ClickAwayListener>
                        </Paper>
                    </Grow>
                )}
            </Popper>
        </>
    );
}

function CadastroPage() {
    const [perfil, setPerfil] = useState<Perfil>("Aluno");
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        // TODO: integrar com o back-end
        console.log({ perfil, nome, email, senha });
    }

    return (
        <Container maxWidth="sm" sx={{ py: 4 }}>
            <Stack spacing={3}>
                <Typography variant="h4">Cadastro</Typography>

                <Stack direction="row" spacing={2} alignItems="center">
                    <Typography variant="body1">Perfil:</Typography>
                    <PerfilSplitButton value={perfil} onChange={setPerfil} />
                </Stack>

                <Box component="form" onSubmit={handleSubmit} noValidate>
                    <Stack spacing={2}>
                        <TextField
                            label="Nome completo"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            fullWidth
                            required
                        />

                        <TextField
                            label="E-mail institucional"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            fullWidth
                            required
                            autoComplete="email"
                            slotProps={{ input: { inputMode: "email" } }}
                        />

                        {/* Campo de senha com ícone de mostrar/ocultar (API v6 com slotProps) */}
                        <TextField
                            label="Senha"
                            type={mostrarSenha ? "text" : "password"}
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            fullWidth
                            required
                            autoComplete="new-password"
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                aria-label={
                                                    mostrarSenha
                                                        ? "Ocultar senha"
                                                        : "Mostrar senha"
                                                }
                                                onClick={() =>
                                                    setMostrarSenha((v) => !v)
                                                }
                                                onMouseDown={(e) =>
                                                    e.preventDefault()
                                                }
                                                edge="end"
                                            >
                                                {mostrarSenha ? (
                                                    <VisibilityOff />
                                                ) : (
                                                    <Visibility />
                                                )}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        <Stack direction="row" spacing={2}>
                            <Button type="submit" variant="contained">
                                Criar conta
                            </Button>
                            <Button component={Link} to="/" variant="outlined">
                                Cancelar
                            </Button>
                        </Stack>
                    </Stack>
                </Box>

                <Typography color="text.secondary" variant="body2">
                    Dica: você pode navegar usando os botões da barra superior,
                    ou{" "}
                    <Button component={Link} to="/" size="small">
                        voltar à página inicial
                    </Button>
                    .
                </Typography>
            </Stack>
        </Container>
    );
}

export const Route = createFileRoute("/_public/cadastro")({
    component: CadastroPage,
});
