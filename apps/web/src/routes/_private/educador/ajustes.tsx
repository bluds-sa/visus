import AddCircleIcon from "@mui/icons-material/AddCircle";
import DeleteIcon from "@mui/icons-material/Delete";
import { Box, Button, IconButton, TextField, Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import type React from "react";
import { useState } from "react";

export const Route = createFileRoute("/_private/educador/ajustes")({
    component: EducadorAjustes,
});

type Formacao = {
    id: number;
    titulo: string;
    instituicao: string;
    dataInicio: string;
    dataConclusao: string;
    descricao: string;
};

function EducadorAjustes() {
    const [form, setForm] = useState({
        nome: "",
        email: "",
        matricula: "",
        titulo: "",
    });

    const [formacoes, setFormacoes] = useState<Formacao[]>([
        {
            id: Date.now(),
            titulo: "",
            instituicao: "",
            dataInicio: "",
            dataConclusao: "",
            descricao: "",
        },
    ]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleFormacaoChange = (
        id: number,
        key: keyof Formacao,
        value: string,
    ) => {
        setFormacoes((prev) =>
            prev.map((f) => (f.id === id ? { ...f, [key]: value } : f)),
        );
    };

    const addFormacao = () => {
        setFormacoes((prev) => [
            ...prev,
            {
                id: Date.now(),
                titulo: "",
                instituicao: "",
                dataInicio: "",
                dataConclusao: "",
                descricao: "",
            },
        ]);
    };

    const removeFormacao = (id: number) => {
        setFormacoes((prev) => prev.filter((f) => f.id !== id));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const payload = { ...form, formacaoAcademica: formacoes };
        // TODO: send payload to API
        console.log("Submit educador ajustes", payload);
    };

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ mb: 2 }}>
                Ajustes - Educador
            </Typography>
            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    maxWidth: 800,
                }}
            >
                <TextField
                    label="Nome"
                    name="nome"
                    value={form.nome}
                    onChange={handleChange}
                    fullWidth
                />
                <TextField
                    label="E-mail"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    fullWidth
                />
                <TextField
                    label="Matrícula"
                    name="matricula"
                    value={form.matricula}
                    onChange={handleChange}
                    fullWidth
                />
                <TextField
                    label="Título"
                    name="titulo"
                    value={form.titulo}
                    onChange={handleChange}
                    fullWidth
                />

                <Box>
                    <Typography variant="h6">Formação Acadêmica</Typography>
                    {formacoes.map((f) => (
                        <Box
                            key={f.id}
                            sx={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr auto",
                                gap: 1,
                                mt: 1,
                                alignItems: "center",
                            }}
                        >
                            <TextField
                                label="Título"
                                value={f.titulo}
                                onChange={(e) =>
                                    handleFormacaoChange(
                                        f.id,
                                        "titulo",
                                        e.target.value,
                                    )
                                }
                            />
                            <TextField
                                label="Instituição"
                                value={f.instituicao}
                                onChange={(e) =>
                                    handleFormacaoChange(
                                        f.id,
                                        "instituicao",
                                        e.target.value,
                                    )
                                }
                            />
                            <Box sx={{ display: "flex", gap: 1 }}>
                                <IconButton
                                    size="small"
                                    onClick={() => removeFormacao(f.id)}
                                    aria-label="remover"
                                >
                                    <DeleteIcon />
                                </IconButton>
                            </Box>
                            <TextField
                                label="Data Início"
                                type="date"
                                value={f.dataInicio}
                                onChange={(e) =>
                                    handleFormacaoChange(
                                        f.id,
                                        "dataInicio",
                                        e.target.value,
                                    )
                                }
                                InputLabelProps={{ shrink: true }}
                            />
                            <TextField
                                label="Data Conclusão"
                                type="date"
                                value={f.dataConclusao}
                                onChange={(e) =>
                                    handleFormacaoChange(
                                        f.id,
                                        "dataConclusao",
                                        e.target.value,
                                    )
                                }
                                InputLabelProps={{ shrink: true }}
                            />
                            <TextField
                                label="Descrição"
                                value={f.descricao}
                                onChange={(e) =>
                                    handleFormacaoChange(
                                        f.id,
                                        "descricao",
                                        e.target.value,
                                    )
                                }
                                fullWidth
                                sx={{ gridColumn: "1 / -1" }}
                            />
                        </Box>
                    ))}
                    <Button
                        startIcon={<AddCircleIcon />}
                        onClick={addFormacao}
                        sx={{ mt: 2 }}
                    >
                        Adicionar formação
                    </Button>
                </Box>

                <Button type="submit" variant="contained" sx={{ mt: 2 }}>
                    Salvar
                </Button>
            </Box>
        </Box>
    );
}
