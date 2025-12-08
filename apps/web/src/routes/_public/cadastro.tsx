// apps/web/src/routes/_public/cadastro.tsx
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
import * as React from "react";

// 👇 imports vindos do Kubb (@visus/api)
import {
  useRegister,                 // hook React Query
  register,                    // função "crua" (opcional; ver comentário no submit)
  registerDTOGeneroEnum,
  registerDTOPeriodoEnum,
  registerDTOAnoEscolarEnum,
  registerDTOUserTypeEnum,
  type RegisterDTO,
} from "@visus/api";

type Perfil = "Aluno" | "Educador" | "Gestor";
const perfis: Perfil[] = ["Aluno", "Educador", "Gestor"];

// mapeia Perfil → enum do backend
const perfilToUserType: Record<Perfil, keyof typeof registerDTOUserTypeEnum> = {
  Aluno: "ESTUDANTE",
  Educador: "EDUCADOR",
  Gestor: "GESTOR",
};

// utilitários de máscara (mantive como você já usa)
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
    .replace(/^(\d{2})(\d)/g, "($1) $2")
    .replace(/(\d{5})(\d{1,4})$/, "$1-$2");

// opções mostradas no UI (valores iguais às chaves dos enums do backend)
const anosEscolares = [
  { label: "1º Fundamental", value: "FUNDAMENTAL_1" },
  { label: "2º Fundamental", value: "FUNDAMENTAL_2" },
  { label: "3º Fundamental", value: "FUNDAMENTAL_3" },
  { label: "4º Fundamental", value: "FUNDAMENTAL_4" },
  { label: "5º Fundamental", value: "FUNDAMENTAL_5" },
  { label: "6º Fundamental", value: "FUNDAMENTAL_6" },
  { label: "7º Fundamental", value: "FUNDAMENTAL_7" },
  { label: "8º Fundamental", value: "FUNDAMENTAL_8" },
  { label: "9º Fundamental", value: "FUNDAMENTAL_9" },
  { label: "1º Médio", value: "MEDIO_1" },
  { label: "2º Médio", value: "MEDIO_2" },
  { label: "3º Médio", value: "MEDIO_3" },
] as const;

const generos = [
  { label: "Masculino", value: "MASCULINO" },
  { label: "Feminino", value: "FEMININO" },
  { label: "Outro", value: "OUTRO" },
  { label: "Prefiro não informar", value: "NAO_INFORMAR" },
] as const;

const periodos = [
  { label: "Matutino", value: "MATUTINO" },
  { label: "Vespertino", value: "VESPERTINO" },
  { label: "Noturno", value: "NOTURNO" },
] as const;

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
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const selectedIndex = React.useMemo(() => perfis.indexOf(value), [value]);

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
        role={undefined}
        transition
        disablePortal
      >
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{
              transformOrigin:
                placement === "bottom" ? "center top" : "center bottom",
            }}
          >
            <Paper>
              <ClickAwayListener onClickAway={handleClose}>
                <MenuList id="perfil-menu" autoFocusItem>
                  {perfis.map((option, index) => (
                    <MenuItem
                      key={option}
                      selected={index === selectedIndex}
                      onClick={(e) => handleItemClick(e, index)}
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

  // hook do Kubb (React Query)
  const {
    mutateAsync: doRegister,
    isPending: isLoading,
    error,
  } = useRegister({
    mutation: {
      onSuccess: () => {
        // redireciona após sucesso
        navigate({ to: "/_public/login" });
      },
    },
  });

  const [localError, setLocalError] = React.useState<string | null>(null);

  const [perfil, setPerfil] = React.useState<Perfil>("Aluno");

  // comuns
  const [nome, setNome] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [senha, setSenha] = React.useState("");
  const [mostrarSenha, setMostrarSenha] = React.useState(false);

  // aluno
  const [cpf, setCpf] = React.useState("");
  const [matriculaAluno, setMatriculaAluno] = React.useState("");
  const [telefone, setTelefone] = React.useState("");
  const [dataNascimento, setDataNascimento] = React.useState("");
  const [periodo, setPeriodo] = React.useState<"" | typeof periodos[number]["value"]>("");
  const [anoEscolar, setAnoEscolar] = React.useState<"" | typeof anosEscolares[number]["value"]>("");
  const [genero, setGenero] = React.useState<"" | typeof generos[number]["value"]>("");

  // educador
  const [titulo, setTitulo] = React.useState("");
  const [formacaoAcademica, setFormacaoAcademica] = React.useState("");

  // gestor
  const [matriculaGestor, setMatriculaGestor] = React.useState("");
  const [cargo, setCargo] = React.useState("");

  const canSubmitCommon = nome.trim() && email.trim() && senha.trim();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLocalError(null);

    if (!canSubmitCommon) {
      setLocalError("Preencha nome, e-mail e senha.");
      return;
    }

    // base do DTO
    const dtoBase: Partial<RegisterDTO> = {
      nome: nome.trim(),
      email: email.trim(),
      senha: senha,
      userType: registerDTOUserTypeEnum[perfilToUserType[perfil]],
    };

    let dto: RegisterDTO;

    if (perfil === "Aluno") {
      if (!cpf || !matriculaAluno || !telefone || !dataNascimento || !periodo || !anoEscolar || !genero) {
        setLocalError("Preencha todos os campos obrigatórios de Aluno.");
        return;
      }
      dto = {
        ...dtoBase,
        cpf,
        matricula: Number(matriculaAluno),
        telefone,
        dataNascimento, // string "YYYY-MM-DD"
        periodo: registerDTOPeriodoEnum[periodo],
        anoEscolar: registerDTOAnoEscolarEnum[anoEscolar],
        genero: registerDTOGeneroEnum[genero],
      } as RegisterDTO;
    } else if (perfil === "Educador") {
      if (!cpf || !titulo) {
        setLocalError("Preencha CPF e Título para Educador.");
        return;
      }
      dto = {
        ...dtoBase,
        cpf,
        titulo,
        formacaoAcademica: formacaoAcademica || undefined,
      } as RegisterDTO;
    } else {
      // Gestor
      if (!matriculaGestor || !cargo) {
        setLocalError("Preencha Matrícula e Cargo para Gestor.");
        return;
      }
      dto = {
        ...dtoBase,
        matricula: Number(matriculaGestor),
        cargo,
      } as RegisterDTO;
    }

    // ✅ usando React Query (hook)
    await doRegister({ data: dto }).catch(() => {
      /* erro já cai no `error` do hook */
    });

    /* ❗ Alternativa sem React Query (cliente “cru”):
    try {
      await register({ data: dto });
      navigate({ to: "/_public/login" });
    } catch (e) {}
    */
  }

  const apiError = (error as any)?.message ?? null;

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Typography variant="h4">Cadastro</Typography>

        {(localError || apiError) && (
          <Alert severity="error">{localError ?? apiError}</Alert>
        )}

        <Stack direction="row" spacing={2} alignItems="center">
          <Typography variant="body1">Perfil:</Typography>
          <PerfilSplitButton value={perfil} onChange={setPerfil} disabled={isLoading} />
        </Stack>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <Stack spacing={2}>
            {/* comuns */}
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
                        aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                        onClick={() => setMostrarSenha((s) => !s)}
                        onMouseDown={(e) => e.preventDefault()}
                        edge="end"
                      >
                        {mostrarSenha ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
            />

            {/* aluno */}
            {perfil === "Aluno" && (
              <Stack spacing={2}>
                <TextField
                  label="CPF"
                  value={cpf}
                  onChange={(e) => setCpf(maskCPF(e.target.value))}
                  fullWidth
                  required
                  disabled={isLoading}
                  slotProps={{ input: { inputMode: "numeric" } }}
                />

                <TextField
                  label="Matrícula"
                  value={matriculaAluno}
                  onChange={(e) => setMatriculaAluno(e.target.value.replace(/\D/g, ""))}
                  fullWidth
                  required
                  disabled={isLoading}
                  slotProps={{ input: { inputMode: "numeric" } }}
                />

                <FormControl fullWidth required disabled={isLoading}>
                  <FormLabel id="periodo">Período</FormLabel>
                  <RadioGroup
                    row
                    aria-labelledby="periodo"
                    value={periodo}
                    onChange={(e) => setPeriodo(e.target.value as any)}
                  >
                    {periodos.map((p) => (
                      <FormControlLabel
                        key={p.value}
                        value={p.value}
                        control={<Radio />}
                        label={p.label}
                      />
                    ))}
                  </RadioGroup>
                </FormControl>

                <FormControl fullWidth required disabled={isLoading}>
                  <FormLabel>Ano escolar</FormLabel>
                  <Select
                    value={anoEscolar}
                    onChange={(e) => setAnoEscolar(e.target.value as any)}
                    displayEmpty
                  >
                    <MenuItem value="">
                      <em>Selecione…</em>
                    </MenuItem>
                    {anosEscolares.map((a) => (
                      <MenuItem key={a.value} value={a.value}>
                        {a.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <TextField
                  label="Telefone"
                  value={telefone}
                  onChange={(e) => setTelefone(maskPhone(e.target.value))}
                  fullWidth
                  required
                  disabled={isLoading}
                  slotProps={{ input: { inputMode: "tel" } }}
                />

                <FormControl fullWidth required disabled={isLoading}>
                  <FormLabel>Gênero</FormLabel>
                  <Select
                    value={genero}
                    onChange={(e) => setGenero(e.target.value as any)}
                    displayEmpty
                  >
                    <MenuItem value="">
                      <em>Selecione…</em>
                    </MenuItem>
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
              </Stack>
            )}

            {/* educador */}
            {perfil === "Educador" && (
              <Stack spacing={2}>
                <TextField
                  label="CPF"
                  value={cpf}
                  onChange={(e) => setCpf(maskCPF(e.target.value))}
                  fullWidth
                  required
                  disabled={isLoading}
                  slotProps={{ input: { inputMode: "numeric" } }}
                />
                <TextField
                  label="Título"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  fullWidth
                  required
                  disabled={isLoading}
                />
                <TextField
                  label="Formação acadêmica"
                  value={formacaoAcademica}
                  onChange={(e) => setFormacaoAcademica(e.target.value)}
                  fullWidth
                  disabled={isLoading}
                />
              </Stack>
            )}

            {/* gestor */}
            {perfil === "Gestor" && (
              <Stack spacing={2}>
                <TextField
                  label="Matrícula"
                  value={matriculaGestor}
                  onChange={(e) => setMatriculaGestor(e.target.value.replace(/\D/g, ""))}
                  fullWidth
                  required
                  disabled={isLoading}
                  slotProps={{ input: { inputMode: "numeric" } }}
                />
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

            <Stack direction="row" spacing={2} sx={{ pt: 1 }}>
              <Button type="submit" variant="contained" disabled={isLoading || !canSubmitCommon}>
                {isLoading ? <CircularProgress size={18} /> : "Criar conta"}
              </Button>
              <Button component={Link} to="/" variant="outlined" disabled={isLoading}>
                Cancelar
              </Button>
            </Stack>
          </Stack>
        </Box>

        <Typography color="text.secondary" variant="body2">
          Já possui conta?{" "}
          <Button component={Link} to="/_public/login" size="small">
            Entrar
          </Button>
        </Typography>
      </Stack>
    </Container>
  );
}

export const Route = createFileRoute("/_public/cadastro")({
  component: CadastroPage,
});
