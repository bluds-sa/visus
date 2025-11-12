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

export const Route = createFileRoute("/_private/gestor/gestorAjustes")({
    component: GestorAjustes,
});

function GestorAjustes() {
    const [form, setForm] = useState({
        nome: "",
        telefone: "",
        genero: "MASCULINO",
        dataNascimento: "",
        matricula: "",
        cargo: "",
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
        console.log("Submit gestor ajustes", form);
    };

    return (
        <Box sx={{ p: 3 }}>
            <Typography variant="h5" sx={{ mb: 2 }}>
                Ajustes - Gestor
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
                <TextField
                    label="Matrícula"
                    name="matricula"
                    value={form.matricula}
                    onChange={handleChange}
                    fullWidth
                />
                <TextField
                    label="Cargo"
                    name="cargo"
                    value={form.cargo}
                    onChange={handleChange}
                    fullWidth
                />

                <Button type="submit" variant="contained">
                    Salvar
                </Button>
            </Box>
        </Box>
    );
}
