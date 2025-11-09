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
    FormControl,
    FormControlLabel,
    FormLabel,
    Grow,
    IconButton,
    InputAdornment,
    InputLabel,
    MenuItem,
    MenuList,
    Paper,
    Popper,
    Radio,
    RadioGroup,
    Select,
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

    // Campos comuns
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mostrarSenha, setMostrarSenha] = useState(false);

    // ---- ALUNO ----
    const [cpf, setCpf] = useState("");
    const [matriculaAluno, setMatriculaAluno] = useState("");
    const [telefone, setTelefone] = useState("");
    const [dataNascimento, setDataNascimento] = useState("");

    type Periodo = "MATUTINO" | "VESPERTINO" | "NOTURNO";
    const [periodo, setPeriodo] = useState<Periodo>("MATUTINO");

    type AnoEscolarCode =
        | ""
        | "1F"
        | "2F"
        | "3F"
        | "4F"
        | "5F"
        | "6F"
        | "7F"
        | "8F"
        | "9F"
        | "1M"
        | "2M"
        | "3M";
    const anosEscolares: { value: AnoEscolarCode; label: string }[] = [
        { value: "1F", label: "1º ano do Fundamental" },
        { value: "2F", label: "2º ano do Fundamental" },
        { value: "3F", label: "3º ano do Fundamental" },
        { value: "4F", label: "4º ano do Fundamental" },
        { value: "5F", label: "5º ano do Fundamental" },
        { value: "6F", label: "6º ano do Fundamental" },
        { value: "7F", label: "7º ano do Fundamental" },
        { value: "8F", label: "8º ano do Fundamental" },
        { value: "9F", label: "9º ano do Fundamental" },
        { value: "1M", label: "1º ano do Ensino Médio" },
        { value: "2M", label: "2º ano do Ensino Médio" },
        { value: "3M", label: "3º ano do Ensino Médio" },
    ];
    const [anoEscolar, setAnoEscolar] = useState<AnoEscolarCode>("");

    type Genero =
        | ""
        | "masculino"
        | "feminino"
        | "outro"
        | "prefiro_nao_informar";
    const generos: { value: Genero; label: string }[] = [
        { value: "masculino", label: "Masculino" },
        { value: "feminino", label: "Feminino" },
        { value: "outro", label: "Outro" },
        { value: "prefiro_nao_informar", label: "Prefiro não informar" },
    ];
    const [genero, setGenero] = useState<Genero>("");

    // ---- EDUCAdOR ----
    const [titulo, setTitulo] = useState("");
    const [formacao, setFormacao] = useState("");

    // ---- GESTOR ----
    const [matriculaGestor, setMatriculaGestor] = useState("");
    const [cargo, setCargo] = useState("");

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        const base = { perfil, nome, email, senha };

        const payload =
            perfil === "Aluno"
                ? {
                      ...base,
                      cpf,
                      matricula: matriculaAluno,
                      telefone,
                      dataNascimento,
                      periodo,
                      anoEscolar,
                      genero,
                  }
                : perfil === "Educador"
                  ? {
                        ...base,
                        titulo,
                        formacaoAcademica: formacao,
                    }
                  : {
                        ...base,
                        matricula: matriculaGestor,
                        cargo,
                    };

        console.log("Cadastro payload →", payload);
        // TODO: integrar com back-end
    }

    // Máscaras simples (sem libs)
    const maskCPF = (v: string) =>
        v
            .replace(/\D/g, "")
            .slice(0, 11)
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d)/, "$1.$2")
            .replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    const maskPhone = (v: string) =>
        v
            .replace(/\D/g, "")
            .slice(0, 11)
            .replace(/(\d{2})(\d)/, "($1) $2")
            .replace(/(\d{5})(\d{1,4})$/, "$1-$2");

    return (
        <Container maxWidth="sm" sx={{ py: 4 }}>
            <Stack spacing={3}>
                <Typography variant="h4">Cadastro</Typography>

                <Typography variant="body2" color="text.secondary">
                    Já possui uma conta?{" "}
                    <Button
                        component={Link}
                        to="/login"
                        variant="text"
                        size="small"
                        sx={{ textTransform: "none", px: 0 }}
                    >
                        Faça login.
                    </Button>
                </Typography>

                <Stack direction="row" spacing={2} alignItems="center">
                    <Typography variant="body1">Perfil:</Typography>
                    <PerfilSplitButton value={perfil} onChange={setPerfil} />
                </Stack>

                <Box component="form" onSubmit={handleSubmit} noValidate>
                    <Stack spacing={2}>
                        {/* Comuns */}
                        <TextField
                            label="Nome completo"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            fullWidth
                            required
                            autoComplete="name"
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

                        <TextField
                            label="Senha"
                            type={mostrarSenha ? "text" : "password"}
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            fullWidth
                            required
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
                                                    setMostrarSenha((s) => !s)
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
                                    autoComplete: "new-password",
                                },
                            }}
                        />

                        {/* Específicos */}
                        {perfil === "Aluno" && (
                            <Stack spacing={2}>
                                <TextField
                                    label="CPF"
                                    value={cpf}
                                    onChange={(e) =>
                                        setCpf(maskCPF(e.target.value))
                                    }
                                    slotProps={{
                                        input: { inputMode: "numeric" },
                                    }}
                                    fullWidth
                                    required
                                />

                                <TextField
                                    label="Matrícula"
                                    value={matriculaAluno}
                                    onChange={(e) =>
                                        setMatriculaAluno(
                                            e.target.value.replace(/\D/g, ""),
                                        )
                                    }
                                    slotProps={{
                                        input: {
                                            inputProps: {
                                                inputMode: "numeric",
                                                pattern: "\\d*",
                                            },
                                        },
                                    }}
                                    fullWidth
                                    required
                                />

                                <FormControl>
                                    <FormLabel id="periodo-label">
                                        Período
                                    </FormLabel>
                                    <RadioGroup
                                        row
                                        aria-labelledby="periodo-label"
                                        value={periodo}
                                        onChange={(_, v) =>
                                            setPeriodo(v as Periodo)
                                        }
                                    >
                                        <FormControlLabel
                                            value="MATUTINO"
                                            control={<Radio />}
                                            label="Matutino"
                                        />
                                        <FormControlLabel
                                            value="VESPERTINO"
                                            control={<Radio />}
                                            label="Vespertino"
                                        />
                                        <FormControlLabel
                                            value="NOTURNO"
                                            control={<Radio />}
                                            label="Noturno"
                                        />
                                    </RadioGroup>
                                </FormControl>

                                <FormControl fullWidth>
                                    <InputLabel id="ano-label">
                                        Ano escolar
                                    </InputLabel>
                                    <Select
                                        labelId="ano-label"
                                        label="Ano escolar"
                                        value={anoEscolar}
                                        onChange={(e) =>
                                            setAnoEscolar(
                                                e.target
                                                    .value as AnoEscolarCode,
                                            )
                                        }
                                        displayEmpty
                                    >
                                        <MenuItem value="" />
                                        {anosEscolares.map((a) => (
                                            <MenuItem
                                                key={a.value}
                                                value={a.value}
                                            >
                                                {a.label}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>

                                <TextField
                                    label="Telefone"
                                    value={telefone}
                                    onChange={(e) =>
                                        setTelefone(maskPhone(e.target.value))
                                    }
                                    slotProps={{ input: { inputMode: "tel" } }}
                                    fullWidth
                                    required
                                />

                                <FormControl fullWidth>
                                    <InputLabel id="genero-label">
                                        Gênero
                                    </InputLabel>
                                    <Select
                                        labelId="genero-label"
                                        label="Gênero"
                                        value={genero}
                                        onChange={(e) =>
                                            setGenero(e.target.value as Genero)
                                        }
                                        displayEmpty
                                    >
                                        <MenuItem value="" />
                                        {generos.map((g) => (
                                            <MenuItem
                                                key={g.value}
                                                value={g.value}
                                            >
                                                {g.label}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>

                                <TextField
                                    label="Data de nascimento"
                                    type="date"
                                    value={dataNascimento}
                                    onChange={(e) =>
                                        setDataNascimento(e.target.value)
                                    }
                                    fullWidth
                                    required
                                    slotProps={{ inputLabel: { shrink: true } }}
                                />
                            </Stack>
                        )}

                        {perfil === "Educador" && (
                            <Stack spacing={2}>
                                <TextField
                                    label="Título (ex.: Doutor, Mestre, Especialista)"
                                    value={titulo}
                                    onChange={(e) => setTitulo(e.target.value)}
                                    fullWidth
                                    required
                                />
                                <TextField
                                    label="Formação acadêmica"
                                    value={formacao}
                                    onChange={(e) =>
                                        setFormacao(e.target.value)
                                    }
                                    fullWidth
                                    required
                                    multiline
                                    minRows={3}
                                    placeholder="Ex.: Licenciatura em Matemática (2015), Mestrado em Educação (2020)"
                                />
                            </Stack>
                        )}

                        {perfil === "Gestor" && (
                            <Stack spacing={2}>
                                <TextField
                                    label="Matrícula"
                                    value={matriculaGestor}
                                    onChange={(e) =>
                                        setMatriculaGestor(
                                            e.target.value.replace(/\D/g, ""),
                                        )
                                    }
                                    slotProps={{
                                        input: { inputMode: "numeric" },
                                    }}
                                    fullWidth
                                    required
                                />
                                <TextField
                                    label="Cargo"
                                    value={cargo}
                                    onChange={(e) => setCargo(e.target.value)}
                                    fullWidth
                                    required
                                />
                            </Stack>
                        )}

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
            </Stack>
        </Container>
    );
}

export const Route = createFileRoute("/_public/cadastro")({
    component: CadastroPage,
});
