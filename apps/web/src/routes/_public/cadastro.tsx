// apps/web/src/routes/cadastro.tsx

import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import {
    Alert,
    Box,
    Button,
    ButtonGroup,
    CircularProgress,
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
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "../../lib/hooks/useAuth";
import type { UserTypeEnum, Genero, Periodo, AnoEscolar } from "../../lib/api/types";

type Perfil = "Aluno" | "Educador" | "Gestor";
const perfis: Perfil[] = ["Aluno", "Educador", "Gestor"];

const perfilToUserType: Record<Perfil, UserTypeEnum> = {
  Aluno: "ESTUDANTE" as UserTypeEnum,
  Educador: "EDUCADOR" as UserTypeEnum,
  Gestor: "GESTOR" as UserTypeEnum,
};

function PerfilSplitButton({
    value,
    onChange,
    label = "Selecionar perfil",
    disabled = false,
}: {
    value: Perfil;
    onChange: (perfil: Perfil) => void;
    label?: string;
    disabled?: boolean;
}) {
    const [open, setOpen] = useState(false);
    const anchorRef = useRef<HTMLDivElement>(null);
    const selectedIndex = useMemo(() => perfis.indexOf(value), [value]);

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
                    disabled={disabled}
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
                    disabled={disabled}
                >
                    <ArrowDropDownIcon />
                </Button>
            </ButtonGroup>

            <Popper
                sx={{ zIndex: 1200 }}
                open={open}
                anchorEl={anchorRef.current}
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
    const navigate = useNavigate();
    const { register, isLoading, error, isAuthenticated } = useAuth();
    const [localError, setLocalError] = useState<string | null>(null);

    // Redirect if already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            navigate({ to: "/_private/dashboard" });
        }
    }, [isAuthenticated, navigate]);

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

    const [periodo, setPeriodo] = useState<Periodo>("MATUTINO");

    type AnoEscolarCode =
        | ""
        | "PRIMEIRO_ANO"
        | "SEGUNDO_ANO"
        | "TERCEIRO_ANO";
    const anosEscolares: { value: AnoEscolarCode; label: string }[] = [
        { value: "PRIMEIRO_ANO", label: "1º ano" },
        { value: "SEGUNDO_ANO", label: "2º ano" },
        { value: "TERCEIRO_ANO", label: "3º ano" },
    ];
    const [anoEscolar, setAnoEscolar] = useState<AnoEscolarCode>("");

    type GeneroCode = "" | "MASCULINO" | "FEMININO" | "OUTRO";
    const generos: { value: GeneroCode; label: string }[] = [
        { value: "MASCULINO", label: "Masculino" },
        { value: "FEMININO", label: "Feminino" },
        { value: "OUTRO", label: "Outro" },
    ];
    const [genero, setGenero] = useState<GeneroCode>("");

    // ---- EDUCAdOR ----
    const [titulo, setTitulo] = useState("");

    // ---- GESTOR ----
    const [cargo, setCargo] = useState("");

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLocalError(null);

        // Validation
        if (!nome || !email || !senha) {
            setLocalError("Nome, email e senha são obrigatórios");
            return;
        }

        const baseData = {
            nome,
            email,
            senha,
            userType: perfilToUserType[perfil],
        };

        if (perfil === "Aluno") {
            if (!cpf || !matriculaAluno || !telefone || !dataNascimento || !anoEscolar || !genero) {
                setLocalError("Preencha todos os campos obrigatórios");
                return;
            }

            const registroData = {
                ...baseData,
                cpf,
                matricula: matriculaAluno,
                telefone,
                dataNascimento,
                periodo,
                anoEscolar: anoEscolar as AnoEscolar,
                genero: genero as Genero,
            };

            register(registroData).catch(() => {
                // Error is handled by useAuth
            });
        } else if (perfil === "Educador") {
            if (!titulo) {
                setLocalError("Título é obrigatório");
                return;
            }

            const registroData = {
                ...baseData,
                titulo,
            };

            register(registroData).catch(() => {
                // Error is handled by useAuth
            });
        } else if (perfil === "Gestor") {
            if (!cargo) {
                setLocalError("Cargo é obrigatório");
                return;
            }

            const registroData = {
                ...baseData,
                cargo,
            };

            register(registroData).catch(() => {
                // Error is handled by useAuth
            });
        }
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

                {(error || localError) && (
                    <Alert severity="error">{error || localError}</Alert>
                )}

                <Stack direction="row" spacing={2} alignItems="center">
                    <Typography variant="body1">Perfil:</Typography>
                    <PerfilSplitButton value={perfil} onChange={setPerfil} disabled={isLoading} />
                </Stack>

                <Box component="form" onSubmit={handleSubmit} noValidate>
                    <Stack spacing={2}>
                        {/* Específicos */}
                        {perfil === "Aluno" && (
                            <Stack spacing={2}>
                                <TextField
                                    label="Nome completo"
                                    value={nome}
                                    onChange={(e) => setNome(e.target.value)}
                                    fullWidth
                                    required
                                    autoComplete="name"
                                    disabled={isLoading}
                                />

                                <TextField
                                    label="E-mail"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    fullWidth
                                    required
                                    autoComplete="email"
                                    disabled={isLoading}
                                    slotProps={{ input: { inputMode: "email" } }}
                                />

                                <TextField
                                    label="Senha"
                                    type={mostrarSenha ? "text" : "password"}
                                    value={senha}
                                    onChange={(e) => setSenha(e.target.value)}
                                    fullWidth
                                    required
                                    disabled={isLoading}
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
                                                        disabled={isLoading}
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
                                    disabled={isLoading}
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
                                    disabled={isLoading}
                                />

                                <FormControl disabled={isLoading}>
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

                                <FormControl fullWidth disabled={isLoading}>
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
                                    disabled={isLoading}
                                />

                                <FormControl fullWidth disabled={isLoading}>
                                    <InputLabel id="genero-label">
                                        Gênero
                                    </InputLabel>
                                    <Select
                                        labelId="genero-label"
                                        label="Gênero"
                                        value={genero}
                                        onChange={(e) =>
                                            setGenero(e.target.value as GeneroCode)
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
                                    disabled={isLoading}
                                    slotProps={{ inputLabel: { shrink: true } }}
                                />
                            </Stack>
                        )}

                        {perfil === "Educador" && (
                            <Stack spacing={2}>
                                <TextField
                                    label="Nome completo"
                                    value={nome}
                                    onChange={(e) => setNome(e.target.value)}
                                    fullWidth
                                    required
                                    autoComplete="name"
                                    disabled={isLoading}
                                />
                                <TextField
                                    label="CPF"
                                    value={cpf}
                                    onChange={(e) => setCpf(maskCPF(e.target.value))}
                                    slotProps={{ input: { inputMode: "numeric" } }}
                                    fullWidth
                                    required
                                    disabled={isLoading}
                                />
                                <TextField
                                    label="E-mail"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    fullWidth
                                    required
                                    autoComplete="email"
                                    disabled={isLoading}
                                    slotProps={{ input: { inputMode: "email" } }}
                                />
                                <TextField
                                    label="Telefone"
                                    value={telefone}
                                    onChange={(e) => setTelefone(maskPhone(e.target.value))}
                                    slotProps={{ input: { inputMode: "tel" } }}
                                    fullWidth
                                    required
                                    disabled={isLoading}
                                />
                                <FormControl fullWidth disabled={isLoading}>
                                    <InputLabel id="genero-label">Gênero</InputLabel>
                                    <Select
                                        labelId="genero-label"
                                        label="Gênero"
                                        value={genero}
                                        onChange={(e) => setGenero(e.target.value as GeneroCode)}
                                        displayEmpty
                                    >
                                        <MenuItem value="" />
                                        {generos.map((g) => (
                                            <MenuItem key={g.value} value={g.value}>
                                                {g.label}
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                                <TextField
                                    label="Data de nascimento"
                                    type="date"
                                    value={dataNascimento}
                                    onChange={(e) => setDataNascimento(e.target.value)}
                                    fullWidth
                                    required
                                    disabled={isLoading}
                                    slotProps={{ inputLabel: { shrink: true } }}
                                />
                                <TextField
                                    label="Senha"
                                    type={mostrarSenha ? "text" : "password"}
                                    value={senha}
                                    onChange={(e) => setSenha(e.target.value)}
                                    fullWidth
                                    required
                                    disabled={isLoading}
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
                                                        disabled={isLoading}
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
                                <TextField
                                    label="Título (ex.: Doutor, Mestre, Especialista)"
                                    value={titulo}
                                    onChange={(e) => setTitulo(e.target.value)}
                                    fullWidth
                                    required
                                    disabled={isLoading}
                                />
                            </Stack>
                        )}

                        {perfil === "Gestor" && (
                            <Stack spacing={2}>
                                <TextField
                                    label="Cargo"
                                    value={cargo}
                                    onChange={(e) => setCargo(e.target.value)}
                                    fullWidth
                                    required
                                    disabled={isLoading}
                                />
                            </Stack>
                        )}

                        <Stack direction="row" spacing={2}>
                            <Button type="submit" variant="contained" disabled={isLoading}>
                                {isLoading ? <CircularProgress size={24} /> : "Criar conta"}
                            </Button>
                            <Button component={Link} to="/" variant="outlined" disabled={isLoading}>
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
