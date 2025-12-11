import {
    Box,
    Button,
    FormControlLabel,
    Slider,
    Stack,
    Switch,
    Typography,
    useTheme,
    Alert,
    AlertTitle,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useColorMode } from "../../../theme-toggle";
import { useScreenReader, useFocusIndicator } from "../../../lib/hooks";
import { ScreenReaderQuickReference } from "../../../components/ScreenReaderQuickReference";
import VolumeUpIcon from "@mui/icons-material/VolumeUp";
import VolumeOffIcon from "@mui/icons-material/VolumeOff";

const LS_KEY = "a11y_settings_v1";

type Settings = {
    screenReader: boolean;
    fontSize: number; // px
    zoom: number; // percent
    bold: boolean;
    highContrast: boolean;
    mode: "light" | "dark";
    speechRate: number;
    speechPitch: number;
    speechVolume: number;
};

const defaultSettings: Settings = {
    screenReader: false,
    fontSize: 16,
    zoom: 100,
    bold: false,
    highContrast: false,
    mode: "light",
    speechRate: 1,
    speechPitch: 1,
    speechVolume: 1,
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

    // Initialize screen reader with current settings
    const { speak, stop, isSupported } = useScreenReader({
        enabled: settings.screenReader,
        rate: settings.speechRate,
        pitch: settings.speechPitch,
        volume: settings.speechVolume,
        lang: 'pt-BR',
    });

    // Initialize focus indicator
    useFocusIndicator({
        enabled: settings.screenReader,
        showTooltip: true,
        color: settings.highContrast ? '#4fc3f7' : '#1976d2',
        width: 3,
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

            {!isSupported && (
                <Alert severity="warning" sx={{ mb: 3 }}>
                    <AlertTitle>Leitor de tela não disponível</AlertTitle>
                    Seu navegador não suporta síntese de voz. O leitor de tela não funcionará.
                </Alert>
            )}

            <Stack spacing={3} sx={{ maxWidth: 720 }}>
                {/* Screen Reader Section */}
                <Box sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
                    <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                        {settings.screenReader ? <VolumeUpIcon /> : <VolumeOffIcon />}
                        Leitor de Tela (TalkBack)
                    </Typography>
                    
                    <FormControlLabel
                        control={
                            <Switch
                                checked={settings.screenReader}
                                onChange={(_, v) => {
                                    setSettings((s) => ({ ...s, screenReader: v }));
                                    if (v) {
                                        speak('Leitor de tela ativado');
                                    } else {
                                        stop();
                                    }
                                }}
                                disabled={!isSupported}
                            />
                        }
                        label="Ativar modo leitor de tela"
                    />

                    {settings.screenReader && (
                        <Box sx={{ mt: 2, pl: 2, borderLeft: '3px solid', borderColor: 'primary.main' }}>
                            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                                Atalhos de teclado:
                            </Typography>
                            <Typography variant="body2" component="div" sx={{ mb: 1 }}>
                                • <strong>Ctrl+Shift+S</strong>: Parar leitura
                            </Typography>
                            <Typography variant="body2" component="div" sx={{ mb: 1 }}>
                                • <strong>Ctrl+Shift+R</strong>: Ler elemento atual
                            </Typography>
                            <Typography variant="body2" component="div" sx={{ mb: 2 }}>
                                • <strong>Ctrl+Shift+H</strong>: Navegar para próximo título
                            </Typography>

                            <Box sx={{ mt: 3 }}>
                                <Typography gutterBottom>
                                    Velocidade da fala: {settings.speechRate.toFixed(1)}x
                                </Typography>
                                <Slider
                                    value={settings.speechRate}
                                    min={0.5}
                                    max={2}
                                    step={0.1}
                                    onChange={(_, v) =>
                                        setSettings((s) => ({
                                            ...s,
                                            speechRate: v as number,
                                        }))
                                    }
                                    aria-label="Velocidade da fala"
                                    sx={{ width: 360 }}
                                />
                            </Box>

                            <Box sx={{ mt: 2 }}>
                                <Typography gutterBottom>
                                    Tom da voz: {settings.speechPitch.toFixed(1)}
                                </Typography>
                                <Slider
                                    value={settings.speechPitch}
                                    min={0.5}
                                    max={2}
                                    step={0.1}
                                    onChange={(_, v) =>
                                        setSettings((s) => ({
                                            ...s,
                                            speechPitch: v as number,
                                        }))
                                    }
                                    aria-label="Tom da voz"
                                    sx={{ width: 360 }}
                                />
                            </Box>

                            <Box sx={{ mt: 2 }}>
                                <Typography gutterBottom>
                                    Volume: {Math.round(settings.speechVolume * 100)}%
                                </Typography>
                                <Slider
                                    value={settings.speechVolume}
                                    min={0}
                                    max={1}
                                    step={0.1}
                                    onChange={(_, v) =>
                                        setSettings((s) => ({
                                            ...s,
                                            speechVolume: v as number,
                                        }))
                                    }
                                    aria-label="Volume"
                                    sx={{ width: 360 }}
                                />
                            </Box>

                            <Button
                                variant="outlined"
                                size="small"
                                onClick={() => speak('Este é um teste do leitor de tela. Velocidade, tom e volume configurados.')}
                                sx={{ mt: 2 }}
                            >
                                Testar Voz
                            </Button>
                        </Box>
                    )}
                </Box>

                {/* Quick Reference Guide */}
                {settings.screenReader && (
                    <Box sx={{ p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
                        <ScreenReaderQuickReference />
                    </Box>
                )}

                {/* Visual Settings */}
                <Typography variant="h6" sx={{ mt: 2 }}>
                    Configurações Visuais
                </Typography>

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

                <Box sx={{ display: "flex", gap: 2, mt: 2 }}>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={() => {
                            speak("Configurações salvas com sucesso");
                        }}
                    >
                        Salvar
                    </Button>
                    <Button 
                        variant="outlined" 
                        onClick={() => {
                            reset();
                            speak("Configurações redefinidas para o padrão");
                        }}
                    >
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
