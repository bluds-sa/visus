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
  CircularProgress,
} from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import React, { useMemo, useState } from "react";

import { useAuth } from "../../../contexts/AuthContext";

// KUBB hooks (assumindo que @visus/api exporta as hooks mostradas)
import {
  useGetUsuariosFromInstituicao,
  useRemoveUsuarioFromInstituicao,
} from "@visus/api";

// 🔥 IMPORTS CORRETOS DOS COMPONENTES (existentes no seu projeto)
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

export default function GestorUsuarios() {
  const { user, token } = useAuth();
  const instituicaoId = user?.instituicao?.id;

  // Query Kubb para listar usuários da instituição
  const usuariosQuery = useGetUsuariosFromInstituicao(instituicaoId ?? 0, {
    query: {
      enabled: !!instituicaoId,
    },
  });

  // Mutation Kubb para remover usuário da instituição
  const removeUsuarioMutation = useRemoveUsuarioFromInstituicao();

  // Estados locais da interface (filtros / diálogos / snackbar)
  const [filtroBusca, setFiltroBusca] = useState("");
  const [filtroRole, setFiltroRole] = useState<UserRole | "TODOS">("TODOS");
  const [apenasVinculados, setApenasVinculados] = useState(true);

  const [viewMode, setViewMode] = useState<"list" | "grid">("list");

  // Diálogo "Vincular por e-mail"
  const [dialogNovoUsuarioOpen, setDialogNovoUsuarioOpen] = useState(false);
  const [novoUsuarioEmail, setNovoUsuarioEmail] = useState("");
  const [novoUsuarioRole, setNovoUsuarioRole] = useState<UserRole>("ESTUDANTE"); // info only

  // Diálogo de desvincular usuário
  const [dialogDesvincularOpen, setDialogDesvincularOpen] = useState(false);
  const [usuarioSelecionado, setUsuarioSelecionado] =
    useState<UsuarioInstituicao | null>(null);
  const [textoConfirmacao, setTextoConfirmacao] = useState("");

  // Snackbar
  const [snackbar, setSnackbar] = useState<{
    open: boolean;
    message: string;
    severity: "success" | "error" | "info" | "warning";
  }>({
    open: false,
    message: "",
    severity: "success",
  });

  // Derived: usuários da API (mapeados para a interface local)
  const usuariosFromApiRaw = usuariosQuery.data ?? [];

  // mapear para o formato esperado pelo UI. Ajuste se o shape real for diferente.
  const usuarios: UsuarioInstituicao[] = (Array.isArray(usuariosFromApiRaw)
    ? usuariosFromApiRaw
    : []
  ).map((u: any) => ({
    id: Number(u.id),
    nome: u.nome ?? u.nomeCompleto ?? u.nomeUsuario ?? (u.email ?? "—"),
    email: u.email ?? (u.usuarioEmail ?? ""),
    tipoUsuario: (u.roles ?? u.tipoUsuario ?? u.role ?? "ESTUDANTE") as UserRole,
    matricula: u.matricula ?? undefined,
    cpf: u.cpf ?? undefined,
    vinculoAtivo: typeof u.vinculoAtivo === "boolean" ? u.vinculoAtivo : true,
    avatarUrl: u.avatarUrl ?? u.foto ?? undefined,
  }));

  // filtros
  const usuariosFiltrados = useMemo(() => {
    return usuarios.filter((u) => {
      if (apenasVinculados && !u.vinculoAtiva && !u.vinculoAtivo) {
        // tratamento genérico caso API use 'vinculoAtiva' ou 'vinculoAtivo'
        return false;
      }
      if (apenasVinculados && !u.vinculoAtivo) return false;
      if (filtroRole !== "TODOS" && u.tipoUsuario !== filtroRole) return false;

      const busca = filtroBusca.trim().toLowerCase();
      if (!busca) return true;

      return (
        (u.nome ?? "").toLowerCase().includes(busca) ||
        (u.email ?? "").toLowerCase().includes(busca) ||
        (u.matricula ?? "").toLowerCase().includes(busca) ||
        (u.cpf ?? "").toLowerCase().includes(busca)
      );
    });
  }, [usuarios, filtroBusca, filtroRole, apenasVinculados]);

  const totalUsuarios = usuarios.filter((u) => u.vinculoAtivo).length;
  const totalEstudantes = usuarios.filter(
    (u) => u.vinculoAtivo && u.tipoUsuario === "ESTUDANTE"
  ).length;
  const totalEducadores = usuarios.filter(
    (u) => u.vinculoAtivo && u.tipoUsuario === "EDUCADOR"
  ).length;
  const totalGestores = usuarios.filter(
    (u) => u.vinculoAtivo && u.tipoUsuario === "GESTOR"
  ).length;

  // helpers snackbar
  function abrirSnackbar(
    message: string,
    severity: "success" | "error" | "info" | "warning" = "success"
  ) {
    setSnackbar({ open: true, message, severity });
  }

  // reset filtros
  const handleResetFiltros = () => {
    setFiltroBusca("");
    setFiltroRole("TODOS");
    setApenasVinculados(true);
  };

  // abrir / fechar diálogo novo usuário
  const handleAbrirNovoUsuario = () => setDialogNovoUsuarioOpen(true);
  const handleFecharNovoUsuario = () => {
    setDialogNovoUsuarioOpen(false);
    setNovoUsuarioEmail("");
    setNovoUsuarioRole("ESTUDANTE");
  };

  // ------------------------------------------------------------------------------------------------
  // BUSCA DE USER ID POR E-MAIL (tenta endpoints comuns). Retorna id numeric ou null.
  // Ajuste a lista `tries` se sua API expuser um endpoint específico.
  // ------------------------------------------------------------------------------------------------
  async function lookupUserIdByEmail(email: string): Promise<number | null> {
    if (!email) return null;
    const tries = [
      // endpoints possíveis — personalize se souber o path exato do seu backend
      `/usuarios?email=${encodeURIComponent(email)}`,
      `/usuarios/email/${encodeURIComponent(email)}`,
      `/usuarios/by-email?email=${encodeURIComponent(email)}`,
      `/auth/users?email=${encodeURIComponent(email)}`,
      `/usuarios/search?email=${encodeURIComponent(email)}`,
    ];

    const headers: Record<string, string> = {
      Accept: "application/json",
    };
    if (token) headers["Authorization"] = `Bearer ${token}`;

    for (const path of tries) {
      try {
        const res = await fetch(path, { method: "GET", headers });
        if (!res.ok) {
          // se 404 ou outro código, pular para a próxima tentativa
          continue;
        }
        const data = await res.json();

        // Possíveis formatos:
        // 1) array -> take first
        if (Array.isArray(data) && data.length > 0 && data[0].id) {
          return Number(data[0].id);
        }
        // 2) objeto direto com id
        if (data && typeof data === "object") {
          const candidate = data.user ?? data.usuario ?? data;
          if (candidate && (candidate.id || candidate.userId || candidate.usuarioId)) {
            // tentar extrair id
            return Number(candidate.id ?? candidate.userId ?? candidate.usuarioId);
          }
          // alguns endpoints retornam { results: [...] }
          if (Array.isArray(data.results) && data.results.length > 0 && data.results[0].id) {
            return Number(data.results[0].id);
          }
        }
      } catch (err) {
        // ignora e tenta o próximo endpoint
        // console.debug("lookupUserIdByEmail error", err);
        continue;
      }
    }
    return null;
  }

  // Handler para vincular usuário por e-mail
  async function handleSalvarNovoUsuarioPorEmail() {
    if (!instituicaoId) {
      abrirSnackbar("Instituição não encontrada no usuário (auth).", "error");
      return;
    }
    const email = novoUsuarioEmail.trim();
    if (!email) {
      abrirSnackbar("Informe um e-mail válido.", "error");
      return;
    }

    try {
      abrirSnackbar("Procurando usuário pelo e-mail...", "info");
      const userId = await lookupUserIdByEmail(email);

      if (!userId) {
        abrirSnackbar(
          `Nenhum usuário encontrado para o e-mail "${email}". Verifique no sistema ou cadastre o usuário primeiro.`,
          "error"
        );
        return;
      }

      // Vincular via endpoint padrão POST /instituicoes/{instituicaoId}/usuarios/{usuarioId}
      const url = `/instituicoes/${instituicaoId}/usuarios/${userId}`;
      const headers: Record<string, string> = {
        "Content-Type": "application/json",
      };
      if (token) headers["Authorization"] = `Bearer ${token}`;

      const res = await fetch(url, {
        method: "POST",
        headers,
      });

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(`Falha ao vincular (status ${res.status}) ${text}`);
      }

      // atualizar listagem
      usuariosQuery.refetch?.();
      abrirSnackbar(`Usuário ${email} vinculado com sucesso (id=${userId}).`, "success");
      handleFecharNovoUsuario();
    } catch (err: any) {
      console.error("Erro ao vincular usuário:", err);
      abrirSnackbar(err?.message ?? "Erro desconhecido ao vincular usuário.", "error");
    }
  }

  // abrir diálogo de desvincular (preenche usuarioSelecionado / limpa confirmação)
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

  // efetiva a remoção (usa mutation Kubb)
  const handleDesvincularUsuario = async () => {
    if (!usuarioSelecionado) return;
    if (!instituicaoId) {
      abrirSnackbar("Instituição não encontrada.", "error");
      return;
    }

    try {
      // Quando usar a mutation Kubb, ela espera { instituicaoId, usuarioId } path params.
      await removeUsuarioMutation.mutateAsync({
        instituicaoId: Number(instituicaoId),
        usuarioId: Number(usuarioSelecionado.id),
      });

      // refetch
      usuariosQuery.refetch?.();

      abrirSnackbar(`Usuário "${usuarioSelecionado.nome}" desvinculado.`, "success");
      fecharDialogDesvincular();
    } catch (err: any) {
      console.error("Erro ao desvincular:", err);
      abrirSnackbar(err?.message ?? "Falha ao desvincular usuário.", "error");
    }
  };

  const textoConfirmacaoEsperado = React.useMemo(() => {
    if (!usuarioSelecionado) return "";
    return `remover ${usuarioSelecionado.nome}`;
  }, [usuarioSelecionado]);

  const confirmacaoValida =
    usuarioSelecionado &&
    textoConfirmacao.trim().toLowerCase() === textoConfirmacaoEsperado.toLowerCase();

  // RENDER
  return (
    <Box sx={{ p: 4, display: "flex", flexDirection: "column", gap: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="h4" sx={{ mb: 3 }}>
            Usuários da Instituição
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Gerencie os estudantes, educadores e gestores vinculados à instituição.
          </Typography>
        </Box>

        <Stack direction="row" alignItems="center">
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mr: 2 }}>
            <Tooltip title="Visualização em lista">
              <IconButton onClick={() => setViewMode("list")} color={viewMode === "list" ? "primary" : "default"} size="small">
                <ViewListIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Visualização em grid">
              <IconButton onClick={() => setViewMode("grid")} color={viewMode === "grid" ? "primary" : "default"} size="small">
                <ViewModuleIcon />
              </IconButton>
            </Tooltip>
          </Stack>

          <Button variant="contained" startIcon={<PersonAddIcon />} onClick={handleAbrirNovoUsuario}>
            Novo Usuário / Vincular
          </Button>
        </Stack>
      </Stack>

      {/* Cards resumo */}
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={1}>
                <GroupIcon fontSize="small" />
                <Typography variant="subtitle2">Usuários vinculados</Typography>
              </Stack>
              <Typography variant="h4" sx={{ mt: 1 }}>
                {usuariosQuery.isLoading ? "—" : totalUsuarios}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Total de contas ativas na instituição.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={1}>
                <SchoolIcon fontSize="small" />
                <Typography variant="subtitle2">Estudantes</Typography>
              </Stack>
              <Typography variant="h4" sx={{ mt: 1 }}>
                {usuariosQuery.isLoading ? "—" : totalEstudantes}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Usuários com perfil de estudante.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={1}>
                <PersonIcon fontSize="small" />
                <Typography variant="subtitle2">Educadores</Typography>
              </Stack>
              <Typography variant="h4" sx={{ mt: 1 }}>
                {usuariosQuery.isLoading ? "—" : totalEducadores}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Professores/educadores vinculados.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Stack direction="row" alignItems="center" spacing={1}>
                <AdminPanelSettingsIcon fontSize="small" />
                <Typography variant="subtitle2">Gestores</Typography>
              </Stack>
              <Typography variant="h4" sx={{ mt: 1 }}>
                {usuariosQuery.isLoading ? "—" : totalGestores}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Contas gestoras desta instituição.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filtros */}
      <Card>
        <CardContent>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems={{ xs: "stretch", md: "center" }} justifyContent="space-between">
            <Stack direction={{ xs: "column", md: "row" }} spacing={2} flex={1}>
              <TextField label="Buscar por nome, e-mail, matrícula ou CPF" variant="outlined" size="small" fullWidth value={filtroBusca} onChange={(e) => setFiltroBusca(e.target.value)} />

              <TextField select label="Tipo de usuário" size="small" value={filtroRole} onChange={(e) => setFiltroRole(e.target.value as UserRole | "TODOS")} SelectProps={{ native: true }} sx={{ minWidth: 180 }}>
                <option value="TODOS">Todos</option>
                <option value="ESTUDANTE">Estudante</option>
                <option value="EDUCADOR">Educador</option>
                <option value="GESTOR">Gestor</option>
              </TextField>
            </Stack>

            <Stack direction={{ xs: "column", md: "row" }} alignItems="center" spacing={1} sx={{ mt: { xs: 2, md: 0 } }}>
              <FormControlLabel control={<Checkbox checked={apenasVinculados} onChange={(e) => setApenasVinculados(e.target.checked)} size="small" />} label="Apenas usuários vinculados" />
              <Tooltip title="Limpar filtros">
                <IconButton onClick={handleResetFiltros}>
                  <RefreshIcon />
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      {/* Lista / Grid */}
      <Card>
        <CardContent>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
            <Stack direction="row" spacing={1} alignItems="center">
              <Typography variant="h6">Usuários vinculados</Typography>
              <Tooltip title="Esta lista representa os usuários associados à instituição atual.">
                <InfoIcon fontSize="small" color="action" />
              </Tooltip>
            </Stack>
            <Typography variant="body2" color="text.secondary">
              {usuariosFiltrados.length} usuário(s) encontrados
            </Typography>
          </Stack>

          <Divider sx={{ mb: 2 }} />

          {usuariosQuery.isLoading ? (
            <Box sx={{ py: 6, display: "flex", justifyContent: "center" }}>
              <CircularProgress />
            </Box>
          ) : viewMode === "list" ? (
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
                      <Typography variant="body2" color="text.secondary" sx={{ py: 2 }}>
                        Nenhum usuário encontrado com os filtros atuais.
                      </Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  usuariosFiltrados.map((usuario) => (
                    <UsuarioListRow key={usuario.id} usuario={usuario} onDesvincular={() => abrirDialogDesvincular(usuario)} />
                  ))
                )}
              </TableBody>
            </Table>
          ) : (
            <Grid container spacing={2}>
              {usuariosFiltrados.length === 0 ? (
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary" align="center" sx={{ py: 2 }}>
                    Nenhum usuário encontrado com os filtros atuais.
                  </Typography>
                </Grid>
              ) : (
                usuariosFiltrados.map((usuario) => (
                  <Grid item xs={12} md={6} key={usuario.id}>
                    <UsuarioGridCard usuario={usuario} onDesvincular={() => abrirDialogDesvincular(usuario)} />
                  </Grid>
                ))
              )}
            </Grid>
          )}
        </CardContent>
      </Card>

      {/* Dialog – Vincular por e-mail */}
      <Dialog open={dialogNovoUsuarioOpen} onClose={handleFecharNovoUsuario} fullWidth maxWidth="sm">
        <DialogTitle>Adicionar usuário à instituição (por e-mail)</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            <Typography variant="body2" color="text.secondary">
              Informe o e-mail do usuário para vinculá-lo à instituição atual. Se o usuário não existir, crie-o previamente no sistema de autenticação (fluxo separado).
            </Typography>

            <TextField label="E-mail do usuário" fullWidth value={novoUsuarioEmail} onChange={(e) => setNovoUsuarioEmail(e.target.value)} helperText="Informe o e-mail do usuário cadastrado no sistema." />

            <TextField select label="Tipo esperado (informativo)" fullWidth value={novoUsuarioRole} onChange={(e) => setNovoUsuarioRole(e.target.value as UserRole)} SelectProps={{ native: true }}>
              <option value="ESTUDANTE">Estudante</option>
              <option value="EDUCADOR">Educador</option>
              <option value="GESTOR">Gestor</option>
            </TextField>

            <Alert severity="info" icon={<InfoIcon />}>
              <Typography variant="body2">
                A ligação real é feita chamando: <code>POST /instituicoes/{"{idInstituicao}"}/usuarios/{"{idUsuario}"}</code>
              </Typography>
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleFecharNovoUsuario}>Cancelar</Button>
          <Button variant="contained" onClick={handleSalvarNovoUsuarioPorEmail} disabled={!novoUsuarioEmail.trim()}>
            Vincular usuário
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialog – Desvincular Usuário */}
      <Dialog open={dialogDesvincularOpen} onClose={fecharDialogDesvincular} fullWidth maxWidth="sm">
        <DialogTitle sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <WarningAmberIcon color="error" />
          Desvincular usuário da instituição
        </DialogTitle>
        <DialogContent dividers sx={{ px: 4, py: 3 }}>
          {usuarioSelecionado && (
            <Stack spacing={2.5}>
              <Typography variant="body2">
                Você está prestes a <strong>remover o vínculo</strong> do usuário:
              </Typography>

              <Alert severity="warning" sx={{ borderRadius: 2, p: 2 }}>
                <Typography variant="body2">
                  <strong>{usuarioSelecionado.nome}</strong>
                  <br />
                  {usuarioSelecionado.email}
                  <br />
                  Tipo: {getTipoUsuarioLabel(usuarioSelecionado.tipoUsuario)}
                </Typography>
              </Alert>

              <Typography variant="body2">Para confirmar a ação, digite exatamente:</Typography>

              <Box sx={{ p: 1.5, borderRadius: 1, bgcolor: "background.default", fontFamily: "monospace", fontSize: 14, mt: 0.5 }}>
                {textoConfirmacaoEsperado}
              </Box>

              <TextField
                label="Confirmação"
                fullWidth
                value={textoConfirmacao}
                onChange={(e) => setTextoConfirmacao(e.target.value)}
                placeholder={textoConfirmacaoEsperado}
                helperText="Esta ação é irreversível do ponto de vista da instituição. O usuário continuará existindo no sistema, mas não estará mais associado a esta instituição."
              />
            </Stack>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Button onClick={fecharDialogDesvincular}>Cancelar</Button>
          <Button variant="contained" color="error" onClick={handleDesvincularUsuario} disabled={!confirmacaoValida}>
            Confirmar desvinculação
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar open={snackbar.open} autoHideDuration={4000} onClose={() => setSnackbar((s) => ({ ...s, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert onClose={() => setSnackbar((s) => ({ ...s, open: false }))} severity={snackbar.severity} variant="filled" sx={{ width: "100%" }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
