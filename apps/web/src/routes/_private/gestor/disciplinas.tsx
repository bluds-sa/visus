// apps/web/src/routes/_private/gestor/disciplinas.tsx

import {
    Add as AddIcon,
    Delete as DeleteIcon,
    Edit as EditIcon,
    Group as GroupIcon,
    Refresh as RefreshIcon,
    WarningAmber as WarningAmberIcon,
} from "@mui/icons-material";
import {
    Alert,
    Autocomplete,
    Box,
    Button,
    Card,
    CardContent,
    Checkbox,
    Chip,
    CircularProgress,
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
import { useAuth } from "../../../contexts/AuthContext"; 

export const Route = createFileRoute("/_private/gestor/disciplinas")({
    component: GestorDisciplinas,
});

// ============================================================================
// TIPOS
// ============================================================================

type TipoUsuario = "ALUNO" | "EDUCADOR" | "GESTOR";

interface UsuarioInstituicao {
    id: string;
    nome: string;
    email: string;
    tipoUsuario: TipoUsuario;
}

interface Disciplina {
    id: string;
    nome: string;
    descricao?: string;
    idEducadorResponsavel: string;
    idInstituicao?: string;
    totalAlunos: number;
}

// ============================================================================
// MOCK DATA – APENAS FRONT, SEM REQUISIÇÕES
// ============================================================================

const MOCK_USUARIOS: UsuarioInstituicao[] = [
    {
        id: "1",
        nome: "Lucas Petenusso Viana",
        email: "lucas.aluno@visus.edu",
        tipoUsuario: "ALUNO",
    },
    {
        id: "2",
        nome: "Ana Silva",
        email: "ana.silva@visus.edu",
        tipoUsuario: "ALUNO",
    },
    {
        id: "3",
        nome: "Bruno Costa",
        email: "bruno.costa@visus.edu",
        tipoUsuario: "ALUNO",
    },
    {
        id: "10",
        nome: "Prof. Carlos Almeida",
        email: "carlos.almeida@visus.edu",
        tipoUsuario: "EDUCADOR",
    },
    {
        id: "11",
        nome: "Profa. Marina Souza",
        email: "marina.souza@visus.edu",
        tipoUsuario: "EDUCADOR",
    },
];

const MOCK_DISCIPLINA_ALUNOS: Record<string, string[]> = {
    "101": ["1", "2"], // Matemática Aplicada
    "102": ["2", "3"], // Língua Portuguesa
};

const MOCK_DISCIPLINAS: Disciplina[] = [
    {
        id: "101",
        nome: "Matemática Aplicada",
        descricao:
            "Resolução de problemas, raciocínio lógico e situações do dia a dia.",
        idEducadorResponsavel: "10",
        totalAlunos: MOCK_DISCIPLINA_ALUNOS["101"].length,
    },
    {
        id: "102",
        nome: "Língua Portuguesa",
        descricao: "Leitura, interpretação de textos e produção escrita.",
        idEducadorResponsavel: "11",
        totalAlunos: MOCK_DISCIPLINA_ALUNOS["102"].length,
    },
];

// Helpers para reset
function cloneMockDisciplinas(): Disciplina[] {
    return MOCK_DISCIPLINAS.map((d) => ({ ...d }));
}

function cloneMockDisciplinaAlunos(): Record<string, string[]> {
    const copy: Record<string, string[]> = {};
    Object.entries(MOCK_DISCIPLINA_ALUNOS).forEach(([k, v]) => {
        copy[k] = [...v];
    });
    return copy;
}

// ============================================================================
// COMPONENTE PRINCIPAL – SOMENTE FRONT / MOCK
// ============================================================================

export default function GestorDisciplinas() {
    const { user, token } = useAuth();
    const instituicaoId = user?.instituicao?.id;

    const [disciplinas, setDisciplinas] = useState<Disciplina[]>(
        cloneMockDisciplinas(),
    );
    const [usuariosInstituicao] = useState<UsuarioInstituicao[]>(MOCK_USUARIOS);
    const [disciplinaAlunosMap, setDisciplinaAlunosMap] = useState<
        Record<string, string[]>
    >(cloneMockDisciplinaAlunos());

    // "loadings" só pra UX visual, mas aqui nunca vão para true
    const [loading] = useState(false);
    const [loadingUsuarios] = useState(false);
    const [loadingAlunosDisciplina] = useState(false);
    const [savingDisciplina, setSavingDisciplina] = useState(false);
    const [savingAlunosDisciplina, setSavingAlunosDisciplina] = useState(false);

    // Filtros
    const [searchNome, setSearchNome] = useState("");
    const [educadorFiltro, setEducadorFiltro] =
        useState<UsuarioInstituicao | null>(null);

    // Dialog de criar / editar disciplina
    const [disciplinaDialogOpen, setDisciplinaDialogOpen] = useState(false);
    const [editingDisciplina, setEditingDisciplina] =
        useState<Disciplina | null>(null);
    const [disciplinaFormNome, setDisciplinaFormNome] = useState("");
    const [disciplinaFormDescricao, setDisciplinaFormDescricao] = useState("");
    const [disciplinaFormEducador, setDisciplinaFormEducador] =
        useState<UsuarioInstituicao | null>(null);

    // Dialog de gerenciamento de alunos
    const [alunosDialogOpen, setAlunosDialogOpen] = useState(false);
    const [disciplinaAlunosTarget, setDisciplinaAlunosTarget] =
        useState<Disciplina | null>(null);
    const [alunosSelecionados, setAlunosSelecionados] = useState<
        UsuarioInstituicao[]
    >([]);
    const [alunosAtuaisIds, setAlunosAtuaisIds] = useState<string[]>([]);

    // Dialog de confirmação de exclusão
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [disciplinaParaExcluir, setDisciplinaParaExcluir] =
        useState<Disciplina | null>(null);
    const [deleteAcknowledge, setDeleteAcknowledge] = useState(false);
    const [deleteConfirmText, setDeleteConfirmText] = useState("");

    // Snackbar
    const [snackbar, setSnackbar] = useState<{
        open: boolean;
        message: string;
        severity: "success" | "error" | "info";
    }>({ open: false, message: "", severity: "success" });

    // ========================================================================
    // DERIVADOS
    // ========================================================================

    const educadores = useMemo(
        () => usuariosInstituicao.filter((u) => u.tipoUsuario === "EDUCADOR"),
        [usuariosInstituicao],
    );

    const alunos = useMemo(
        () => usuariosInstituicao.filter((u) => u.tipoUsuario === "ALUNO"),
        [usuariosInstituicao],
    );

    const disciplinasFiltradas = useMemo(() => {
        return disciplinas.filter((disc) => {
            const matchNome = disc.nome
                .toLowerCase()
                .includes(searchNome.toLowerCase().trim());

            const matchEducador =
                !educadorFiltro ||
                disc.idEducadorResponsavel === educadorFiltro.id;

            return matchNome && matchEducador;
        });
    }, [disciplinas, searchNome, educadorFiltro]);

    const totalAlunosTodasDisciplinas = useMemo(
        () => disciplinas.reduce((acc, d) => acc + (d.totalAlunos ?? 0), 0),
        [disciplinas],
    );

    const deleteExpectedPhrase = disciplinaParaExcluir
        ? `deletar disciplina ${disciplinaParaExcluir.nome}`
        : "";

    const canConfirmDelete =
        deleteAcknowledge &&
        deleteConfirmText.trim() === (deleteExpectedPhrase || "").trim();

    // ========================================================================
    // SNACKBAR
    // ========================================================================

    function abrirSnackbar(
        message: string,
        severity: "success" | "error" | "info" = "success",
    ) {
        setSnackbar({ open: true, message, severity });
    }

    // ========================================================================
    // RESET MOCK (BOTÃO RECARREGAR)
    // ========================================================================

    function resetMockData() {
        setDisciplinas(cloneMockDisciplinas());
        setDisciplinaAlunosMap(cloneMockDisciplinaAlunos());
        setSearchNome("");
        setEducadorFiltro(null);
        abrirSnackbar("Dados de exemplo recarregados.", "info");
    }

    // ========================================================================
    // CRUD DISCIPLINA (APENAS ESTADO LOCAL)
    // ========================================================================

    function abrirDialogNovaDisciplina() {
        setEditingDisciplina(null);
        setDisciplinaFormNome("");
        setDisciplinaFormDescricao("");
        setDisciplinaFormEducador(null);
        setDisciplinaDialogOpen(true);
    }

    function abrirDialogEditarDisciplina(disciplina: Disciplina) {
        setEditingDisciplina(disciplina);
        setDisciplinaFormNome(disciplina.nome);
        setDisciplinaFormDescricao(disciplina.descricao ?? "");
        const educador = educadores.find(
            (e) => e.id === disciplina.idEducadorResponsavel,
        );
        setDisciplinaFormEducador(educador ?? null);
        setDisciplinaDialogOpen(true);
    }

    function fecharDialogDisciplina() {
        if (savingDisciplina) return;
        setDisciplinaDialogOpen(false);
    }

    function salvarDisciplina() {
        if (!disciplinaFormNome.trim() || !disciplinaFormEducador) {
            abrirSnackbar(
                "Preencha o nome da disciplina e selecione um educador responsável.",
                "error",
            );
            return;
        }

        setSavingDisciplina(true);

        const nome = disciplinaFormNome.trim();
        const descricao = disciplinaFormDescricao.trim() || undefined;
        const idEducadorResponsavel = disciplinaFormEducador.id;

        // Regra simples de unicidade de nome (mock)
        const nomeJaExiste = disciplinas.some(
            (d) =>
                d.nome.toLowerCase() === nome.toLowerCase() &&
                d.id !== editingDisciplina?.id,
        );

        if (nomeJaExiste) {
            abrirSnackbar(
                "Já existe uma disciplina com este nome (mock de regra de negócio).",
                "error",
            );
            setSavingDisciplina(false);
            return;
        }

        if (editingDisciplina) {
            // Atualizar no estado
            setDisciplinas((prev) =>
                prev.map((d) =>
                    d.id === editingDisciplina.id
                        ? { ...d, nome, descricao, idEducadorResponsavel }
                        : d,
                ),
            );
            abrirSnackbar("Disciplina atualizada (mock).", "success");
        } else {
            // Criar nova disciplina no estado
            const newId = Date.now().toString();
            const novaDisciplina: Disciplina = {
                id: newId,
                nome,
                descricao,
                idEducadorResponsavel,
                totalAlunos: 0,
            };

            setDisciplinas((prev) => [...prev, novaDisciplina]);
            setDisciplinaAlunosMap((prev) => ({
                ...prev,
                [newId]: [],
            }));
            abrirSnackbar("Disciplina criada (mock).", "success");
        }

        setSavingDisciplina(false);
        setDisciplinaDialogOpen(false);
    }

    // Abre o diálogo "pesado" de confirmação
    function removerDisciplina(disciplina: Disciplina) {
        setDisciplinaParaExcluir(disciplina);
        setDeleteAcknowledge(false);
        setDeleteConfirmText("");
        setDeleteDialogOpen(true);
    }

    // Confirma exclusão (depois de checkbox + frase correta)
    function confirmarExclusaoDisciplina() {
        if (!disciplinaParaExcluir) return;

        const disciplina = disciplinaParaExcluir;

        setDisciplinas((prev) => prev.filter((d) => d.id !== disciplina.id));
        setDisciplinaAlunosMap((prev) => {
            const copy = { ...prev };
            delete copy[disciplina.id];
            return copy;
        });

        setDeleteDialogOpen(false);
        setDisciplinaParaExcluir(null);
        setDeleteAcknowledge(false);
        setDeleteConfirmText("");

        abrirSnackbar("Disciplina removida (mock).", "success");
    }

    function fecharDialogExcluir() {
        setDeleteDialogOpen(false);
        setDisciplinaParaExcluir(null);
        setDeleteAcknowledge(false);
        setDeleteConfirmText("");
    }

    // ========================================================================
    // GERENCIAR ALUNOS DA DISCIPLINA (APENAS ESTADO LOCAL)
    // ========================================================================

    function abrirDialogAlunosDisciplina(disciplina: Disciplina) {
        setDisciplinaAlunosTarget(disciplina);

        const idsAlunos = disciplinaAlunosMap[disciplina.id] ?? [];
        setAlunosAtuaisIds(idsAlunos);

        const alunosSelecionadosInicial = alunos.filter((a) =>
            idsAlunos.includes(a.id),
        );
        setAlunosSelecionados(alunosSelecionadosInicial);

        setAlunosDialogOpen(true);
    }

    function fecharDialogAlunosDisciplina() {
        if (savingAlunosDisciplina) return;
        setAlunosDialogOpen(false);
        setDisciplinaAlunosTarget(null);
        setAlunosSelecionados([]);
        setAlunosAtuaisIds([]);
    }

    function salvarAlunosDisciplina() {
        if (!disciplinaAlunosTarget) return;

        const disciplinaId = disciplinaAlunosTarget.id;

        const novosIds = new Set(alunosSelecionados.map((a) => a.id));
        const atuaisSet = new Set(alunosAtuaisIds);

        const paraAdicionar: string[] = [];
        const paraRemover: string[] = [];

        novosIds.forEach((id) => {
            if (!atuaisSet.has(id)) {
                paraAdicionar.push(id);
            }
        });

        atuaisSet.forEach((id) => {
            if (!novosIds.has(id)) {
                paraRemover.push(id);
            }
        });

        if (paraAdicionar.length === 0 && paraRemover.length === 0) {
            abrirSnackbar(
                "Nenhuma alteração de alunos para salvar (mock).",
                "info",
            );
            return;
        }

        setSavingAlunosDisciplina(true);

        const novosIdsArray = Array.from(novosIds);

        // Atualiza mapa de alunos da disciplina
        setDisciplinaAlunosMap((prev) => ({
            ...prev,
            [disciplinaId]: novosIdsArray,
        }));

        // Atualiza total de alunos na disciplina
        setDisciplinas((prev) =>
            prev.map((d) =>
                d.id === disciplinaId
                    ? { ...d, totalAlunos: novosIdsArray.length }
                    : d,
            ),
        );

        setSavingAlunosDisciplina(false);
        fecharDialogAlunosDisciplina();
        abrirSnackbar("Alunos atualizados (mock).", "success");
    }

    // ========================================================================
    // RENDER
    // ========================================================================

    return (
        <Box sx={{ p: 4 }}>
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{ mb: 3 }}
            >
                <Box>
                    <Typography variant="h4" sx={{ mb: 0.5 }}>
                        Disciplinas
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Gerencie as disciplinas (turmas), educadores
                        responsáveis e alunos matriculados.
                    </Typography>
                </Box>

                <Stack direction="row" spacing={1}>
                    <Tooltip title="Recarregar dados de exemplo">
                        <IconButton onClick={resetMockData}>
                            <RefreshIcon />
                        </IconButton>
                    </Tooltip>
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={abrirDialogNovaDisciplina}
                    >
                        Nova Disciplina
                    </Button>
                </Stack>
            </Stack>

            {/* Cards de resumo */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid item xs={12} md={3}>
                    <Card>
                        <CardContent>
                            <Typography
                                variant="subtitle2"
                                color="text.secondary"
                            >
                                Total de Disciplinas
                            </Typography>
                            <Typography variant="h5">
                                {disciplinas.length}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} md={3}>
                    <Card>
                        <CardContent>
                            <Typography
                                variant="subtitle2"
                                color="text.secondary"
                            >
                                Total de Alunos (somatório)
                            </Typography>
                            <Typography variant="h5">
                                {totalAlunosTodasDisciplinas}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            {/* Filtros */}
            <Card sx={{ mb: 3 }}>
                <CardContent>
                    <Stack
                        direction={{ xs: "column", md: "row" }}
                        spacing={2}
                        alignItems={{ xs: "stretch", md: "center" }}
                    >
                        <TextField
                            label="Pesquisar por nome"
                            size="small"
                            value={searchNome}
                            onChange={(e) => setSearchNome(e.target.value)}
                            sx={{ minWidth: 240 }}
                        />

                        <Autocomplete
                            options={educadores}
                            loading={loadingUsuarios}
                            size="small"
                            getOptionLabel={(option) =>
                                option ? `${option.nome} (${option.email})` : ""
                            }
                            value={educadorFiltro}
                            onChange={(_, value) => setEducadorFiltro(value)}
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Filtrar por Educador Responsável"
                                    InputProps={{
                                        ...params.InputProps,
                                        endAdornment: (
                                            <>
                                                {loadingUsuarios ? (
                                                    <CircularProgress
                                                        size={16}
                                                    />
                                                ) : null}
                                                {params.InputProps.endAdornment}
                                            </>
                                        ),
                                    }}
                                />
                            )}
                            sx={{ minWidth: 320 }}
                        />

                        <Button
                            variant="text"
                            onClick={() => {
                                setSearchNome("");
                                setEducadorFiltro(null);
                            }}
                        >
                            Limpar filtros
                        </Button>
                    </Stack>
                </CardContent>
            </Card>

            {/* Tabela de disciplinas */}
            <Card>
                <CardContent sx={{ p: 0 }}>
                    {loading ? (
                        <Box
                            sx={{
                                py: 6,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <CircularProgress />
                        </Box>
                    ) : disciplinasFiltradas.length === 0 ? (
                        <Box sx={{ p: 3 }}>
                            <Typography color="text.secondary">
                                Nenhuma disciplina encontrada. Clique em{" "}
                                <b>Nova Disciplina</b> para criar a primeira
                                (mock).
                            </Typography>
                        </Box>
                    ) : (
                        <Table size="small">
                            <TableHead>
                                <TableRow>
                                    <TableCell>Nome</TableCell>
                                    <TableCell>Descrição</TableCell>
                                    <TableCell>Educador Responsável</TableCell>
                                    <TableCell align="center">
                                        Total de Alunos
                                    </TableCell>
                                    <TableCell align="right">Ações</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {disciplinasFiltradas.map((disciplina) => {
                                    const educador = educadores.find(
                                        (e) =>
                                            e.id ===
                                            disciplina.idEducadorResponsavel,
                                    );

                                    return (
                                        <TableRow key={disciplina.id} hover>
                                            <TableCell>
                                                <Stack
                                                    direction="row"
                                                    spacing={1}
                                                    alignItems="center"
                                                >
                                                    <Typography
                                                        fontWeight={600}
                                                    >
                                                        {disciplina.nome}
                                                    </Typography>
                                                </Stack>
                                            </TableCell>
                                            <TableCell>
                                                {disciplina.descricao || (
                                                    <Typography
                                                        color="text.secondary"
                                                        variant="body2"
                                                    >
                                                        —
                                                    </Typography>
                                                )}
                                            </TableCell>
                                            <TableCell>
                                                {educador ? (
                                                    <Stack spacing={0.5}>
                                                        <Typography>
                                                            {educador.nome}
                                                        </Typography>
                                                        <Typography
                                                            variant="caption"
                                                            color="text.secondary"
                                                        >
                                                            {educador.email}
                                                        </Typography>
                                                    </Stack>
                                                ) : (
                                                    <Chip
                                                        label="Educador não encontrado (mock)"
                                                        size="small"
                                                        color="warning"
                                                        variant="outlined"
                                                    />
                                                )}
                                            </TableCell>
                                            <TableCell align="center">
                                                <Chip
                                                    icon={
                                                        <GroupIcon fontSize="small" />
                                                    }
                                                    label={
                                                        disciplina.totalAlunos ??
                                                        0
                                                    }
                                                    size="small"
                                                    variant="outlined"
                                                />
                                            </TableCell>
                                            <TableCell align="right">
                                                <Stack
                                                    direction="row"
                                                    spacing={1}
                                                    justifyContent="flex-end"
                                                >
                                                    <Tooltip title="Gerenciar alunos (mock)">
                                                        <IconButton
                                                            size="small"
                                                            onClick={() =>
                                                                abrirDialogAlunosDisciplina(
                                                                    disciplina,
                                                                )
                                                            }
                                                        >
                                                            <GroupIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title="Editar disciplina (mock)">
                                                        <IconButton
                                                            size="small"
                                                            onClick={() =>
                                                                abrirDialogEditarDisciplina(
                                                                    disciplina,
                                                                )
                                                            }
                                                        >
                                                            <EditIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title="Remover disciplina (mock)">
                                                        <IconButton
                                                            size="small"
                                                            color="error"
                                                            onClick={() =>
                                                                removerDisciplina(
                                                                    disciplina,
                                                                )
                                                            }
                                                        >
                                                            <DeleteIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                </Stack>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>

            {/* DIALOG – CRIAR / EDITAR DISCIPLINA */}
            <Dialog
                open={disciplinaDialogOpen}
                onClose={fecharDialogDisciplina}
                maxWidth="md"
                fullWidth
                PaperProps={{
                    sx: { borderRadius: 3 },
                }}
            >
                <DialogTitle sx={{ px: 3, pt: 2.5, pb: 1.5 }}>
                    {editingDisciplina
                        ? "Editar Disciplina"
                        : "Nova Disciplina"}
                </DialogTitle>
                <DialogContent
                    dividers
                    sx={{
                        px: 3,
                        pt: 2,
                        pb: 2,
                    }}
                >
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <TextField
                            label="Nome da Disciplina *"
                            value={disciplinaFormNome}
                            onChange={(e) =>
                                setDisciplinaFormNome(e.target.value)
                            }
                            fullWidth
                            autoFocus
                        />

                        <TextField
                            label="Descrição (opcional)"
                            value={disciplinaFormDescricao}
                            onChange={(e) =>
                                setDisciplinaFormDescricao(e.target.value)
                            }
                            fullWidth
                            multiline
                            minRows={3}
                        />

                        <Autocomplete
                            options={educadores}
                            loading={loadingUsuarios}
                            value={disciplinaFormEducador}
                            onChange={(_, value) =>
                                setDisciplinaFormEducador(value)
                            }
                            getOptionLabel={(option) =>
                                option ? `${option.nome} (${option.email})` : ""
                            }
                            renderInput={(params) => (
                                <TextField
                                    {...params}
                                    label="Educador Responsável *"
                                    InputProps={{
                                        ...params.InputProps,
                                        endAdornment: (
                                            <>
                                                {loadingUsuarios ? (
                                                    <CircularProgress
                                                        size={16}
                                                    />
                                                ) : null}
                                                {params.InputProps.endAdornment}
                                            </>
                                        ),
                                    }}
                                />
                            )}
                        />

                        <Divider />
                        <Typography variant="caption" color="text.secondary">
                            Regras (mock):
                            <br />– Cada disciplina tem apenas <b>um</b>{" "}
                            educador responsável.
                            <br />– O nome da disciplina deve ser único dentro
                            da mesma instituição.
                        </Typography>
                    </Stack>
                </DialogContent>
                <DialogActions
                    sx={{
                        px: 3,
                        py: 2,
                        gap: 1.5,
                        justifyContent: "flex-end",
                    }}
                >
                    <Button
                        onClick={fecharDialogDisciplina}
                        disabled={savingDisciplina}
                    >
                        Cancelar
                    </Button>
                    <Button
                        onClick={salvarDisciplina}
                        variant="contained"
                        disabled={savingDisciplina}
                    >
                        {savingDisciplina ? "Salvando..." : "Salvar"}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* DIALOG – GERENCIAR ALUNOS DA DISCIPLINA */}
            <Dialog
                open={alunosDialogOpen}
                onClose={fecharDialogAlunosDisciplina}
                maxWidth="lg"
                fullWidth
                PaperProps={{
                    sx: { borderRadius: 3 },
                }}
            >
                <DialogTitle sx={{ px: 3, pt: 2.5, pb: 1.5 }}>
                    Gerenciar alunos da disciplina{" "}
                    {disciplinaAlunosTarget
                        ? `"${disciplinaAlunosTarget.nome}"`
                        : ""}
                </DialogTitle>
                <DialogContent
                    dividers
                    sx={{
                        px: 3,
                        pt: 2,
                        pb: 2,
                    }}
                >
                    {loadingAlunosDisciplina ? (
                        <Box
                            sx={{
                                py: 4,
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                        >
                            <CircularProgress />
                        </Box>
                    ) : (
                        <Stack spacing={2}>
                            <Typography variant="body2" color="text.secondary">
                                Selecione os alunos que devem estar matriculados
                                nesta disciplina. Ao salvar, o sistema irá
                                apenas atualizar o estado local (mock).
                            </Typography>

                            <Autocomplete
                                multiple
                                options={alunos}
                                disableCloseOnSelect
                                getOptionLabel={(option) =>
                                    option
                                        ? `${option.nome} (${option.email})`
                                        : ""
                                }
                                value={alunosSelecionados}
                                onChange={(_, value) =>
                                    setAlunosSelecionados(value)
                                }
                                renderInput={(params) => (
                                    <TextField
                                        {...params}
                                        label="Alunos matriculados na disciplina"
                                        placeholder="Busque pelo nome ou e-mail"
                                    />
                                )}
                                renderOption={(props, option, { selected }) => (
                                    <li {...props} key={option.id}>
                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            justifyContent="space-between"
                                            sx={{ width: "100%" }}
                                        >
                                            <Box>
                                                <Typography>
                                                    {option.nome}
                                                </Typography>
                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    {option.email}
                                                </Typography>
                                            </Box>
                                            {selected && (
                                                <Chip
                                                    label="Selecionado"
                                                    size="small"
                                                    color="primary"
                                                />
                                            )}
                                        </Stack>
                                    </li>
                                )}
                            />

                            <Divider />
                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Dica: use o campo acima para buscar rapidamente
                                alunos por nome ou e-mail. Esta tela está
                                funcionando 100% em memória, sem comunicação com
                                o backend.
                            </Typography>
                        </Stack>
                    )}
                </DialogContent>
                <DialogActions
                    sx={{
                        px: 3,
                        py: 2,
                        gap: 1.5,
                        justifyContent: "flex-end",
                    }}
                >
                    <Button
                        onClick={fecharDialogAlunosDisciplina}
                        disabled={savingAlunosDisciplina}
                    >
                        Cancelar
                    </Button>
                    <Button
                        onClick={salvarAlunosDisciplina}
                        variant="contained"
                        disabled={
                            savingAlunosDisciplina || loadingAlunosDisciplina
                        }
                    >
                        {savingAlunosDisciplina
                            ? "Salvando..."
                            : "Salvar alterações"}
                    </Button>
                </DialogActions>
            </Dialog>

            {/* DIALOG – CONFIRMAÇÃO DE EXCLUSÃO DE DISCIPLINA */}
            <Dialog
                open={deleteDialogOpen}
                onClose={fecharDialogExcluir}
                maxWidth="sm"
                fullWidth
                PaperProps={{
                    sx: { borderRadius: 3 },
                }}
            >
                <DialogTitle sx={{ px: 3, pt: 2.5, pb: 1 }}>
                    <Stack direction="row" spacing={1} alignItems="center">
                        <WarningAmberIcon color="error" />
                        <Typography component="span" variant="h6">
                            Excluir disciplina de forma permanente
                        </Typography>
                    </Stack>
                </DialogTitle>
                <DialogContent
                    dividers
                    sx={{
                        px: 3,
                        pt: 2,
                        pb: 2,
                    }}
                >
                    <Stack spacing={2}>
                        <Typography variant="body2">
                            Você está prestes a excluir a disciplina{" "}
                            <Typography
                                component="span"
                                fontWeight={700}
                                color="error.main"
                            >
                                {disciplinaParaExcluir?.nome ?? "—"}
                            </Typography>
                            .
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            Essa ação é <b>irreversível</b> e deve ser utilizada
                            apenas em situações excepcionais de correção de
                            cadastro institucional.
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            Após a exclusão:
                            <br />– A disciplina deixará de aparecer nos
                            dashboards e telas dos alunos e educadores.
                            <br />– Os vínculos de matrícula dos alunos com esta
                            disciplina serão removidos.
                            <br />– Qualquer relatório, histórico ou análise que
                            dependa desta disciplina poderá ficar inconsistente
                            ou incompleto.
                            <br />– Esta ação não poderá ser desfeita por nenhum
                            usuário.
                        </Typography>

                        <Typography variant="body2" color="text.secondary">
                            Recomenda-se revisar relatórios, exportar dados
                            relevantes e confirmar com a coordenação antes de
                            prosseguir.
                        </Typography>

                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={deleteAcknowledge}
                                    onChange={(e) =>
                                        setDeleteAcknowledge(e.target.checked)
                                    }
                                    color="error"
                                />
                            }
                            label={
                                <Typography variant="body2">
                                    Estou ciente de que a exclusão desta
                                    disciplina é permanente e{" "}
                                    <b>
                                        aceito integralmente os impactos
                                        acadêmicos e operacionais
                                    </b>{" "}
                                    para todos os alunos e educadores
                                    envolvidos.
                                </Typography>
                            }
                        />

                        <TextField
                            label="Para confirmar, digite exatamente a frase abaixo"
                            value={deleteConfirmText}
                            onChange={(e) =>
                                setDeleteConfirmText(e.target.value)
                            }
                            fullWidth
                            placeholder={
                                deleteExpectedPhrase ||
                                "deletar disciplina Nome da Disciplina"
                            }
                            error={
                                !!deleteConfirmText &&
                                deleteConfirmText.trim() !==
                                    (deleteExpectedPhrase || "").trim()
                            }
                            helperText={
                                deleteExpectedPhrase
                                    ? `Frase esperada: "${deleteExpectedPhrase}"`
                                    : "Selecione uma disciplina para ver a frase de confirmação."
                            }
                        />
                    </Stack>
                </DialogContent>
                <DialogActions
                    sx={{
                        px: 3,
                        py: 2,
                        gap: 1.5,
                        justifyContent: "flex-end",
                    }}
                >
                    <Button onClick={fecharDialogExcluir}>Cancelar</Button>
                    <Button
                        onClick={confirmarExclusaoDisciplina}
                        variant="contained"
                        color="error"
                        disabled={!canConfirmDelete}
                    >
                        Excluir disciplina permanentemente
                    </Button>
                </DialogActions>
            </Dialog>

            {/* SNACKBAR */}
            <Snackbar
                open={snackbar.open}
                autoHideDuration={4000}
                onClose={() =>
                    setSnackbar((prev) => ({ ...prev, open: false }))
                }
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
                <Alert
                    elevation={3}
                    variant="filled"
                    onClose={() =>
                        setSnackbar((prev) => ({ ...prev, open: false }))
                    }
                    severity={snackbar.severity}
                >
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Box>
    );
}
