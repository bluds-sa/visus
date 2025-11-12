import {
    Box,
    Button,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    Typography,
} from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";
import type React from "react";
import { useState } from "react";

export const Route = createFileRoute("/_private/estudante/estudanteAjustes")({
    component: EstudanteAjustes,
});

function EstudanteAjustes() {
    const [form, setForm] = useState({
        nome: "",
        cpf: "",
        email: "",
        matricula: "",
        periodo: "MATUTINO",
        anoEscolar: "PRIMEIRO_ANO",
        telefone: "",
        genero: "MASCULINO",
        dataNascimento: "",
    });

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSelect = (name: string, value: string) => {
        setForm({ ...form, [name]: value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: send form to API
        console.log("Submit estudante ajustes", form);
    };

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ mb: 2 }}>
                Ajustes - Estudante
            </Typography>
            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    maxWidth: 600,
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
                    label="CPF"
                    name="cpf"
                    value={form.cpf}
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

                <FormControl fullWidth>
                    <InputLabel id="periodo-label">Período</InputLabel>
                    <Select
                        labelId="periodo-label"
                        value={form.periodo}
                        label="Período"
                        onChange={(e) =>
                            handleSelect("periodo", e.target.value)
                        }
                    >
                        <MenuItem value="MATUTINO">Matutino</MenuItem>
                        <MenuItem value="VESPERTINO">Vespertino</MenuItem>
                        <MenuItem value="NOTURNO">Noturno</MenuItem>
                    </Select>
                </FormControl>

                <FormControl fullWidth>
                    <InputLabel id="ano-label">Ano escolar</InputLabel>
                    <Select
                        labelId="ano-label"
                        value={form.anoEscolar}
                        label="Ano escolar"
                        onChange={(e) =>
                            handleSelect("anoEscolar", e.target.value)
                        }
                    >
                        <MenuItem value="PRIMEIRO_ANO">Primeiro ano</MenuItem>
                        <MenuItem value="SEGUNDO_ANO">Segundo ano</MenuItem>
                        <MenuItem value="TERCEIRO_ANO">Terceiro ano</MenuItem>
                    </Select>
                </FormControl>

                <TextField
                    label="Telefone"
                    name="telefone"
                    value={form.telefone}
                    onChange={handleChange}
                    fullWidth
                />

                <FormControl fullWidth>
                    <InputLabel id="genero-label">Gênero</InputLabel>
                    <Select
                        labelId="genero-label"
                        value={form.genero}
                        label="Gênero"
                        onChange={(e) => handleSelect("genero", e.target.value)}
                    >
                        <MenuItem value="MASCULINO">Masculino</MenuItem>
                        <MenuItem value="FEMININO">Feminino</MenuItem>
                        <MenuItem value="OUTRO">Outro</MenuItem>
                    </Select>
                </FormControl>

                <TextField
                    label="Data de Nascimento"
                    name="dataNascimento"
                    type="date"
                    value={form.dataNascimento}
                    onChange={handleChange}
                    InputLabelProps={{ shrink: true }}
                />

                <Button type="submit" variant="contained">
                    Salvar
                </Button>
            </Box>
        </Box>
    );
}
