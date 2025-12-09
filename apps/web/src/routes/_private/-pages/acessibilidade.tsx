import {
    Box,
    Button,
    FormControlLabel,
    Slider,
    Stack,
    Switch,
    Typography,
    useTheme,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useColorMode } from "../../../theme-toggle";

const LS_KEY = "a11y_settings_v1";

type Settings = {
    screenReader: boolean;
    fontSize: number; // px
    zoom: number; // percent
    bold: boolean;
    highContrast: boolean;
    mode: "light" | "dark";
};

const defaultSettings: Settings = {
    screenReader: false,
    fontSize: 16,
    zoom: 100,
    bold: false,
    highContrast: false,
    mode: "light",
};

function applySettings(s: Settings) {
    try {
        // font size
        document.documentElement.style.fontSize = `${s.fontSize}px`;

        // zoom (uses non-standard zoom but works in most browsers)
        // apply on body to scale layout
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        document.body.style.zoom = `${s.zoom}%`;

        // bold fonts and high contrast via body classes
        if (s.bold) document.body.classList.add("a11y-bold");
        else document.body.classList.remove("a11y-bold");

        if (s.highContrast) document.body.classList.add("a11y-high-contrast");
        else document.body.classList.remove("a11y-high-contrast");

        // screen reader mode flag
        if (s.screenReader)
            document.body.setAttribute("data-a11y-screenreader", "true");
        else document.body.removeAttribute("data-a11y-screenreader");
    } catch (_e) {
        // fail silently
        // console.warn("Failed to apply accessibility settings", e);
    }
}

function ensureStyles() {
    const id = "a11y-styles";
    if (document.getElementById(id)) return;
    const style = document.createElement("style");
    style.id = id;
    style.innerHTML = `
        :root {
            --a11y-font-weight: 400;
        }

        body.a11y-bold {
            --a11y-font-weight: 700;
        }

        body.a11y-high-contrast { 
            background: #000 !important; 
            color: #fff !important; 
        }

        body.a11y-high-contrast a { 
            color: #4fc3f7 !important; 
        }

        [data-a11y-screenreader="true"] *:focus {
            outline: 3px solid #1976d2 !important;
        }
    `;
    document.head.appendChild(style);
}

export default function Acessibilidade() {
    const { toggle } = useColorMode();
    const theme = useTheme();
    const themeMode = theme.palette.mode; // "light" | "dark"

    const [settings, setSettings] = useState<Settings>(() => {
        try {
            const raw = localStorage.getItem(LS_KEY);
            if (raw) return { ...defaultSettings, ...JSON.parse(raw) };
        } catch (_e) {}
        return defaultSettings;
    });

    useEffect(() => {
        ensureStyles();
        applySettings(settings);
        try {
            localStorage.setItem(LS_KEY, JSON.stringify(settings));
        } catch (_e) {}
    }, [settings]);

    useEffect(() => {
        if (settings.highContrast && themeMode !== "dark") {
            toggle();
            return;
        }
    
        if (!settings.highContrast && themeMode !== settings.mode) {
            toggle();
        }
    }, [settings.highContrast]);

    function reset() {
        setSettings(defaultSettings);
    }

    return (
        <Box sx={{ p: 4 }}>
            <Typography variant="h4" sx={{ mb: 1 }}>
                Acessibilidade
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Ajuste opções de acessibilidade para melhorar sua experiência.
            </Typography>

            <Stack spacing={3} sx={{ maxWidth: 720 }}>
                <FormControlLabel
                    control={
                        <Switch
                            checked={settings.screenReader}
                            onChange={(_, v) =>
                                setSettings((s) => ({ ...s, screenReader: v }))
                            }
                        />
                    }
                    label="Ativar modo leitor de tela"
                />

                <Box>
                    <Typography gutterBottom>
                        Tamanho do texto: {settings.fontSize}px
                    </Typography>
                    <Slider
                        value={settings.fontSize}
                        min={12}
                        max={24}
                        step={1}
                        onChange={(_, v) =>
                            setSettings((s) => ({
                                ...s,
                                fontSize: v as number,
                            }))
                        }
                        aria-label="Tamanho do texto"
                        sx={{ width: 360 }}
                    />
                </Box>

                <Box>
                    <Typography gutterBottom>
                        Zoom da página: {settings.zoom}%
                    </Typography>
                    <Slider
                        value={settings.zoom}
                        min={80}
                        max={150}
                        step={5}
                        onChange={(_, v) =>
                            setSettings((s) => ({ ...s, zoom: v as number }))
                        }
                        aria-label="Zoom da página"
                        sx={{ width: 360 }}
                    />
                </Box>

                <FormControlLabel
                    control={
                        <Switch
                            checked={settings.bold}
                            onChange={(_, v) =>
                                setSettings((s) => ({ ...s, bold: v }))
                            }
                        />
                    }
                    label="Fonte em negrito"
                />

                <FormControlLabel
                    control={
                        <Switch
                            checked={settings.highContrast}
                            onChange={(_, v) =>
                                setSettings((s) => ({ ...s, highContrast: v }))
                            }
                        />
                    }
                    label="Alto contraste"
                />

                <Box sx={{ display: "flex", gap: 2 }}>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={() => alert("Configurações aplicadas")}
                    >
                        Salvar
                    </Button>
                    <Button variant="outlined" onClick={reset}>
                        Redefinir para padrão
                    </Button>
                </Box>

                <Box
                    aria-live="polite"
                    sx={{ position: "absolute", left: -9999 }}
                >
                    {settings.screenReader
                        ? "Modo leitor de tela ativado"
                        : "Modo leitor de tela desativado"}
                </Box>
            </Stack>
        </Box>
    );
}
