import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";
import React from "react";

export default function corrigirTarefasDialog() {
    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 3 }}>
                Correção de Atividades
            </Typography>

            <Stack direction="row" spacing={2} sx={{ mb: 2 }}>
                <Card sx={{ minWidth: 180 }}>
                    <CardContent>
                        <Typography variant="subtitle2">Total</Typography>
                        <Typography variant="h6">{stats.total}</Typography>
                    </CardContent>
                </Card>
                <Card sx={{ minWidth: 180 }}>
                    <CardContent>
                        <Typography variant="subtitle2">Corrigidas</Typography>
                        <Typography variant="h6">{stats.graded}</Typography>
                    </CardContent>
                </Card>
                <Card sx={{ minWidth: 180 }}>
                    <CardContent>
                        <Typography variant="subtitle2">Média</Typography>
                        <Typography variant="h6">{stats.avg ?? "—"}</Typography>
                    </CardContent>
                </Card>
                <Card sx={{ minWidth: 180 }}>
                    <CardContent>
                        <Typography variant="subtitle2">Atrasadas</Typography>
                        <Typography variant="h6">{stats.late}</Typography>
                    </CardContent>
                </Card>
            </Stack>

            <Card>
                <CardContent>
                    <Typography color="textSecondary" sx={{ mb: 2 }}>
                        Lista de submissões
                    </Typography>

                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Estudante</TableCell>
                                <TableCell>Atividade</TableCell>
                                <TableCell>Enviado em</TableCell>
                                <TableCell>Prazo</TableCell>{" "}
                                {/* <-- New column */}
                                <TableCell>Status</TableCell>
                                <TableCell>Nota</TableCell>
                                <TableCell align="right">Ações</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {submissions.map((s) => (
                                <TableRow key={s.id} hover>
                                    <TableCell>{s.studentName}</TableCell>
                                    <TableCell>{s.assignmentTitle}</TableCell>
                                    <TableCell>{s.submittedAt}</TableCell>

                                    {/* New due date column */}
                                    <TableCell>{s.dueDate ?? "—"}</TableCell>

                                    <TableCell>
                                        {isLate(s) ? (
                                            <Chip
                                                label="Atrasado"
                                                color="error"
                                                size="small"
                                            />
                                        ) : (
                                            <Chip
                                                label="No prazo"
                                                color="default"
                                                size="small"
                                            />
                                        )}
                                    </TableCell>

                                    <TableCell>
                                        {s.grade != null ? (
                                            <Chip
                                                label={String(s.grade)}
                                                color="success"
                                                size="small"
                                            />
                                        ) : (
                                            <Chip
                                                label="Sem nota"
                                                size="small"
                                            />
                                        )}
                                    </TableCell>

                                    <TableCell align="right">
                                        <Button
                                            size="small"
                                            onClick={() => openSubmission(s)}
                                        >
                                            Abrir
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </Box>
    );
}
