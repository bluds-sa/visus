// apps/web/src/routes/_private/gestor/usuarios.tsx

import {
    AdminPanelSettings as AdminPanelSettingsIcon,
    Group as GroupIcon,
    Info as InfoIcon,
    PersonAdd as PersonAddIcon,
    Person as PersonIcon,
    Refresh as RefreshIcon,
    School as SchoolIcon,
    ViewList as ViewListIcon,
    ViewModule as ViewModuleIcon,
    WarningAmber as WarningAmberIcon,
} from "@mui/icons-material";
import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Checkbox,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Divider,
    FormControlLabel,
    Grid,
    IconButton,
    Snackbar,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Tooltip,
    Typography,
} from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import React, { useMemo, useState } from "react";

// 🔥 IMPORTS CORRETOS DOS COMPONENTES
import { UsuarioGridCard } from "../gestor/-components/userGridCard";
import { UsuarioListRow } from "../gestor/-components/userListRow";

export const Route = createFileRoute("/_private/gestor/usuarios")({
    component: GestorUsuarios,
});

type UserRole = "ESTUDANTE" | "EDUCADOR" | "GESTOR";

interface UsuarioInstituicao {
    id: number;
    nome: string;
    email: string;
    tipoUsuario: UserRole;
    matricula?: string;
    cpf?: string;
    vinculoAtivo: boolean;
    avatarUrl?: string;
}

// ============================================================================
// MOCK DATA – EXEMPLO COMO SE VIESSE DO BACKEND
// ============================================================================

const MOCK_USUARIOS: UsuarioInstituicao[] = [
    {
        id: 1,
        nome: "Lucas Petenusso Viana",
        email: "lucas.viana@fatec.sp.gov.br",
        tipoUsuario: "ESTUDANTE",
        matricula: "20250001",
        cpf: "111.111.111-11",
        vinculoAtivo: true,
        avatarUrl: "/static/images/avatar/1.jpg",
    },
    {
        id: 2,
        nome: "Rosângela Kronig",
        email: "rosangela.kronig@fatecsp.gov.br",
        tipoUsuario: "EDUCADOR",
        matricula: "EDU-0001",
        cpf: "222.222.222-22",
        vinculoAtivo: true,
        avatarUrl: "/static/images/avatar/2.jpg",
    },
    {
        id: 3,
        nome: "Gimenez do bem",
        email: "gimas.laranjeira@fatecsp.gov.br",
        tipoUsuario: "GESTOR",
        matricula: "GST-0001",
        cpf: "333.333.333-33",
        vinculoAtivo: true,
        avatarUrl: "/static/images/avatar/3.jpg",
    },
    {
        id: 4,
        nome: "João Silva",
        email: "joao.silva@visus.edu.br",
        tipoUsuario: "ESTUDANTE",
        matricula: "20250002",
        cpf: "444.444.444-44",
        vinculoAtivo: true,
        avatarUrl: "/static/images/avatar/1.jpg",
    },
    {
        id: 5,
        nome: "doja Souza",
        email: "doja.souza@visus.edu.br",
        tipoUsuario: "EDUCADOR",
        matricula: "EDU-0002",
        cpf: "555.555.555-55",
        vinculoAtivo: true,
        avatarUrl: "/static/images/avatar/2.jpg",
    },
    {
        id: 6,
        nome: "Gestor Antigo (sem vínculo)",
        email: "gestor.antigo@visus.edu.br",
        tipoUsuario: "GESTOR",
        matricula: "GST-0002",
        cpf: "666.666.666-66",
        vinculoAtivo: false,
        avatarUrl: "/static/images/avatar/3.jpg",
    },
];

const getTipoUsuarioLabel = (tipo: UserRole): string => {
    switch (tipo) {
        case "ESTUDANTE":
            return "Estudante";
        case "EDUCADOR":
            return "Educador";
        case "GESTOR":
            return "Gestor";
        default:
            return tipo;
    }
};

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export default function GestorUsuarios() {
    const [usuarios, setUsuarios] =
        useState<UsuarioInstituicao[]>(MOCK_USUARIOS);

    // filtros
    const [filtroBusca, setFiltroBusca] = useState("");
    const [filtroRole, setFiltroRole] = useState<UserRole | "TODOS">("TODOS");
    const [apenasVinculados, setApenasVinculados] = useState(true);

    // visualização (list ou grid)
    const [viewMode, setViewMode] = useState<"list" | "grid">("list");

    // diálogo de novo usuário
    const [dialogNovoUsuarioOpen, setDialogNovoUsuarioOpen] = useState(false);
    const [novoUsuarioEmail, setNovoUsuarioEmail] = useState("");
    const [novoUsuarioRole, setNovoUsuarioRole] =
        useState<UserRole>("ESTUDANTE");

    // diálogo de desvincular usuário
    const [dialogDesvincularOpen, setDialogDesvincularOpen] = useState(false);
    const [usuarioSelecionado, setUsuarioSelecionado] =
        useState<UsuarioInstituicao | null>(null);
    const [textoConfirmacao, setTextoConfirmacao] = useState("");

    // snackbar
    const [snackbar, setSnackbar] = useState<{
        open: boolean;
        message: string;
        severity: "success" | "error" | "info" | "warning";
    }>({
        open: false,
        message: "",
        severity: "success",
    });

    // ========================================================================
    // DERIVADOS (filtros, contagens)
    // ========================================================================

    const usuariosFiltrados = useMemo(() => {
        return usuarios.filter((u) => {
            if (apenasVinculados && !u.vinculoAtivo) return false;
            if (filtroRole !== "TODOS" && u.tipoUsuario !== filtroRole)
                return false;

            const busca = filtroBusca.trim().toLowerCase();
            if (!busca) return true;

            return (
                u.nome.toLowerCase().includes(busca) ||
                u.email.toLowerCase().includes(busca) ||
                (u.matricula ?? "").toLowerCase().includes(busca) ||
                (u.cpf ?? "").toLowerCase().includes(busca)
            );
        });
    }, [usuarios, filtroBusca, filtroRole, apenasVinculados]);

    const totalUsuarios = usuarios.filter((u) => u.vinculoAtivo).length;
    const totalEstudantes = usuarios.filter(
        (u) => u.vinculoAtivo && u.tipoUsuario === "ESTUDANTE",
    ).length;
    const totalEducadores = usuarios.filter(
        (u) => u.vinculoAtivo && u.tipoUsuario === "EDUCADOR",
    ).length;
    const totalGestores = usuarios.filter(
        (u) => u.vinculoAtivo && u.tipoUsuario === "GESTOR",
    ).length;

    // ========================================================================
    // HANDLERS
    // ========================================================================

    const handleResetFiltros = () => {
        setFiltroBusca("");
        setFiltroRole("TODOS");
        setApenasVinculados(true);
    };

    const handleAbrirNovoUsuario = () => {
        setDialogNovoUsuarioOpen(true);
    };

    const handleFecharNovoUsuario = () => {
        setDialogNovoUsuarioOpen(false);
        setNovoUsuarioEmail("");
        setNovoUsuarioRole("ESTUDANTE");
    };

    const handleSalvarNovoUsuario = () => {
        setSnackbar({
            open: true,
            message:
                "Ação simulada: usuário será criado/vinculado à instituição (integrar com backend).",
            severity: "info",
        });
        handleFecharNovoUsuario();
    };

    const abrirDialogDesvincular = (usuario: UsuarioInstituicao) => {
        setUsuarioSelecionado(usuario);
        setTextoConfirmacao("");
        setDialogDesvincularOpen(true);
    };

    const fecharDialogDesvincular = () => {
        setDialogDesvincularOpen(false);
        setUsuarioSelecionado(null);
        setTextoConfirmacao("");
    };

    const handleDesvincularUsuario = () => {
        if (!usuarioSelecionado) return;

        const gestoresAtivos = usuarios.filter(
            (u) => u.vinculoAtivo && u.tipoUsuario === "GESTOR",
        ).length;

        if (
            usuarioSelecionado.tipoUsuario === "GESTOR" &&
            gestoresAtivos <= 1 &&
            usuarioSelecionado.vinculoAtivo
        ) {
            setSnackbar({
                open: true,
                message:
                    "Não é possível desvincular o único gestor associado à instituição.",
                severity: "error",
            });
            return;
        }

        setUsuarios((prev) =>
            prev.map((u) =>
                u.id === usuarioSelecionado.id
                    ? { ...u, vinculoAtivo: false }
                    : u,
            ),
        );

        setSnackbar({
            open: true,
            message: `Usuário "${usuarioSelecionado.nome}" desvinculado da instituição (simulado).`,
            severity: "success",
        });

        fecharDialogDesvincular();
    };

    const textoConfirmacaoEsperado = useMemo(() => {
        if (!usuarioSelecionado) return "";
        return `remover ${usuarioSelecionado.nome}`;
    }, [usuarioSelecionado]);

    const confirmacaoValida =
        usuarioSelecionado &&
        textoConfirmacao.trim().toLowerCase() ===
            textoConfirmacaoEsperado.toLowerCase();

    // ========================================================================
    // RENDER
    // ========================================================================

    return (
        <Box sx={{ p: 4, display: "flex", flexDirection: "column", gap: 3 }}>
            {/* Cabeçalho */}
            <Stack
                direction="row"
                justifyContent="space-between"
                alignItems="center"
            >
                <Box>
                    <Typography variant="h4" sx={{ mb: 3 }}>
                        Usuários da Instituição
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Gerencie os estudantes, educadores e gestores vinculados
                        à instituição.
                    </Typography>
                </Box>

                <Stack direction="row" alignItems="center">
                    {/* Grupo de botões de visualização com margem à direita */}
                    <Stack
                        direction="row"
                        spacing={1}
                        alignItems="center"
                        sx={{ mr: 2 }}
                    >
                        <Tooltip title="Visualização em lista">
                            <IconButton
                                onClick={() => setViewMode("list")}
                                color={
                                    viewMode === "list" ? "primary" : "default"
                                }
                                size="small"
                            >
                                <ViewListIcon />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Visualização em grid">
                            <IconButton
                                onClick={() => setViewMode("grid")}
                                color={
                                    viewMode === "grid" ? "primary" : "default"
                                }
                                size="small"
                            >
                                <ViewModuleIcon />
                            </IconButton>
                        </Tooltip>
                    </Stack>

                    <Button
                        variant="contained"
                        startIcon={<PersonAddIcon />}
                        onClick={handleAbrirNovoUsuario}
                    >
                        Novo Usuário / Vincular
                    </Button>
                </Stack>
            </Stack>

            {/* Cards de resumo */}
            <Grid container spacing={2}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={1}
                            >
                                <GroupIcon fontSize="small" />
                                <Typography variant="subtitle2">
                                    Usuários vinculados
                                </Typography>
                            </Stack>
                            <Typography variant="h4" sx={{ mt: 1 }}>
                                {totalUsuarios}
                            </Typography>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Total de contas ativas na instituição.
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={1}
                            >
                                <SchoolIcon fontSize="small" />
                                <Typography variant="subtitle2">
                                    Estudantes
                                </Typography>
                            </Stack>
                            <Typography variant="h4" sx={{ mt: 1 }}>
                                {totalEstudantes}
                            </Typography>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Usuários com perfil de estudante.
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={1}
                            >
                                <PersonIcon fontSize="small" />
                                <Typography variant="subtitle2">
                                    Educadores
                                </Typography>
                            </Stack>
                            <Typography variant="h4" sx={{ mt: 1 }}>
                                {totalEducadores}
                            </Typography>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Professores/educadores vinculados.
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Stack
                                direction="row"
                                alignItems="center"
                                spacing={1}
                            >
                                <AdminPanelSettingsIcon fontSize="small" />
                                <Typography variant="subtitle2">
                                    Gestores
                                </Typography>
                            </Stack>
                            <Typography variant="h4" sx={{ mt: 1 }}>
                                {totalGestores}
                            </Typography>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Contas gestoras desta instituição.
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Filtros */}
            <Card>
                <CardContent>
                    <Stack
                        direction={{ xs: "column", md: "row" }}
                        spacing={2}
                        alignItems={{ xs: "stretch", md: "center" }}
                        justifyContent="space-between"
                    >
                        <Stack
                            direction={{ xs: "column", md: "row" }}
                            spacing={2}
                            flex={1}
                        >
                            <TextField
                                label="Buscar por nome, e-mail, matrícula ou CPF"
                                variant="outlined"
                                size="small"
                                fullWidth
                                value={filtroBusca}
                                onChange={(e) => setFiltroBusca(e.target.value)}
                            />

                            <TextField
                                select
                                label="Tipo de usuário"
                                size="small"
                                value={filtroRole}
                                onChange={(e) =>
                                    setFiltroRole(
                                        e.target.value as UserRole | "TODOS",
                                    )
                                }
                                SelectProps={{ native: true }}
                                sx={{ minWidth: 180 }}
                            >
                                <option value="TODOS">Todos</option>
                                <option value="ESTUDANTE">Estudante</option>
                                <option value="EDUCADOR">Educador</option>
                                <option value="GESTOR">Gestor</option>
                            </TextField>
                        </Stack>

                        <Stack
                            direction={{ xs: "column", md: "row" }}
                            alignItems="center"
                            spacing={1}
                            sx={{ mt: { xs: 2, md: 0 } }}
                        >
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={apenasVinculados}
                                        onChange={(e) =>
                                            setApenasVinculados(
                                                e.target.checked,
                                            )
                                        }
                                        size="small"
                                    />
                                }
                                label="Apenas usuários vinculados"
                            />
                            <Tooltip title="Limpar filtros">
                                <IconButton onClick={handleResetFiltros}>
                                    <RefreshIcon />
                                </IconButton>
                            </Tooltip>
                        </Stack>
                    </Stack>
                </CardContent>
            </Card>

            {/* Lista ou Grid de usuários */}
            <Card>
                <CardContent>
                    <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{ mb: 2 }}
                    >
                        <Stack direction="row" spacing={1} alignItems="center">
                            <Typography variant="h6">
                                Usuários vinculados
                            </Typography>
                            <Tooltip title="Esta lista representa os usuários associados à instituição atual.">
                                <InfoIcon fontSize="small" color="action" />
                            </Tooltip>
                        </Stack>
                        <Typography variant="body2" color="text.secondary">
                            {usuariosFiltrados.length} usuário(s) encontrados
                        </Typography>
                    </Stack>

                    <Divider sx={{ mb: 2 }} />

                    {viewMode === "list" ? (
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    <TableCell>Usuário</TableCell>
                                    <TableCell>E-mail</TableCell>
                                    <TableCell>Tipo</TableCell>
                                    <TableCell>Matrícula</TableCell>
                                    <TableCell>CPF</TableCell>
                                    <TableCell>Vínculo</TableCell>
                                    <TableCell align="right">Ações</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {usuariosFiltrados.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={7} align="center">
                                            <Typography
                                                variant="body2"
                                                color="text.secondary"
                                                sx={{ py: 2 }}
                                            >
                                                Nenhum usuário encontrado com os
                                                filtros atuais.
                                            </Typography>
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    usuariosFiltrados.map((usuario) => (
                                        <UsuarioListRow
                                            key={usuario.id}
                                            usuario={usuario}
                                            onDesvincular={() =>
                                                abrirDialogDesvincular(usuario)
                                            }
                                        />
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    ) : (
                        <Grid container spacing={2}>
                            {usuariosFiltrados.length === 0 ? (
                                <Grid item xs={12}>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        align="center"
                                        sx={{ py: 2 }}
                                    >
                                        Nenhum usuário encontrado com os filtros
                                        atuais.
                                    </Typography>
                                </Grid>
                            ) : (
                                usuariosFiltrados.map((usuario) => (
                                    <Grid item xs={12} md={6} key={usuario.id}>
                                        <UsuarioGridCard
                                            usuario={usuario}
                                            onDesvincular={() =>
                                                abrirDialogDesvincular(usuario)
                                            }
                                        />
                                    </Grid>
                                ))
                            )}
                        </Grid>
                    )}
                </CardContent>
            </Card>

            {/* Dialog – Novo Usuário / Vincular */}
            <Dialog
                open={dialogNovoUsuarioOpen}
                onClose={handleFecharNovoUsuario}
                fullWidth
                maxWidth="sm"
            >
                <DialogTitle>Adicionar usuário à instituição</DialogTitle>
                <DialogContent dividers>
                    <Stack spacing={2}>
                        <Typography variant="body2" color="text.secondary">
                            Você pode:
                            <br />
                            <strong>1)</strong> Criar um novo usuário via fluxo
                            de registro (<code>/auth/register</code>) e já
                            vinculá-lo à instituição;
                            <br />
                            <strong>2)</strong> Vincular um usuário existente
                            usando e-mail ou ID.
                        </Typography>

                        <TextField
                            label="E-mail ou ID do usuário"
                            fullWidth
                            value={novoUsuarioEmail}
                            onChange={(e) =>
                                setNovoUsuarioEmail(e.target.value)
                            }
                            helperText="Use o e-mail de login ou o identificador do usuário."
                        />

                        <TextField
                            select
                            label="Tipo de usuário"
                            fullWidth
                            value={novoUsuarioRole}
                            onChange={(e) =>
                                setNovoUsuarioRole(e.target.value as UserRole)
                            }
                            SelectProps={{ native: true }}
                        >
                            <option value="ESTUDANTE">Estudante</option>
                            <option value="EDUCADOR">Educador</option>
                            <option value="GESTOR">Gestor</option>
                        </TextField>

                        <Alert severity="info" icon={<InfoIcon />}>
                            <Typography variant="body2">
                                <strong>Back-end:</strong> a implementação real
                                desta ação deverá:
                                <br />- Validar se o usuário já existe (por
                                e-mail/ID);
                                <br />- Se não existir, criar via{" "}
                                <code>/auth/register</code>;
                                <br />- Vincular à instituição com{" "}
                                <code>
                                    /instituicao/&#123;idInstituicao&#125;/usuarios/&#123;idUsuario&#125;
                                </code>
                                .
                            </Typography>
                        </Alert>
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleFecharNovoUsuario}>Cancelar</Button>
                    <Button
                        variant="contained"
                        onClick={handleSalvarNovoUsuario}
                        disabled={!novoUsuarioEmail.trim()}
                    >
                        Confirmar
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Dialog – Desvincular Usuário */}
            <Dialog
                open={dialogDesvincularOpen}
                onClose={fecharDialogDesvincular}
                fullWidth
                maxWidth="sm"
            >
                <DialogTitle
                    sx={{ display: "flex", alignItems: "center", gap: 1 }}
                >
                    <WarningAmberIcon color="error" />
                    Desvincular usuário da instituição
                </DialogTitle>
                <DialogContent
                    dividers
                    sx={{
                        px: 4,
                        py: 3,
                    }}
                >
                    {usuarioSelecionado && (
                        <Stack spacing={2.5}>
                            <Typography variant="body2">
                                Você está prestes a{" "}
                                <strong>remover o vínculo</strong> do usuário:
                            </Typography>

                            <Alert
                                severity="warning"
                                sx={{
                                    borderRadius: 2,
                                    p: 2,
                                }}
                            >
                                <Typography variant="body2">
                                    <strong>{usuarioSelecionado.nome}</strong>
                                    <br />
                                    {usuarioSelecionado.email}
                                    <br />
                                    Tipo:{" "}
                                    {getTipoUsuarioLabel(
                                        usuarioSelecionado.tipoUsuario,
                                    )}
                                </Typography>
                            </Alert>

                            <Typography variant="body2">
                                Para confirmar a ação, digite exatamente:
                            </Typography>

                            <Box
                                sx={{
                                    p: 1.5,
                                    borderRadius: 1,
                                    bgcolor: "background.default",
                                    fontFamily: "monospace",
                                    fontSize: 14,
                                    mt: 0.5,
                                }}
                            >
                                {textoConfirmacaoEsperado}
                            </Box>

                            <TextField
                                label="Confirmação"
                                fullWidth
                                value={textoConfirmacao}
                                onChange={(e) =>
                                    setTextoConfirmacao(e.target.value)
                                }
                                placeholder={textoConfirmacaoEsperado}
                                helperText="Esta ação é irreversível do ponto de vista da instituição. O usuário continuará existindo no sistema, mas não estará mais associado a esta instituição."
                            />
                        </Stack>
                    )}
                </DialogContent>
                <DialogActions
                    sx={{
                        px: 3,
                        py: 2,
                    }}
                >
                    <Button onClick={fecharDialogDesvincular}>Cancelar</Button>
                    <Button
                        variant="contained"
                        color="error"
                        onClick={handleDesvincularUsuario}
                        disabled={!confirmacaoValida}
                    >
                        Confirmar desvinculação
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Snackbar */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
                anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
            >
                <Alert
                    onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
                    severity={snackbar.severity}
                    variant="filled"
                    sx={{ width: "100%" }}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}
