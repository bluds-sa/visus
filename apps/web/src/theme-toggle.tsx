import { CssBaseline, ThemeProvider } from "@mui/material";
import {
    createContext,
    type ReactNode,
    useContext,
    useMemo,
    useState,
} from "react";
import { darkTheme, lightTheme } from "./theme";

const ColorModeCtx = createContext<{ toggle: () => void }>({
    toggle: () => {},
});
export const useColorMode = () => useContext(ColorModeCtx);

export function ThemeRoot({ children }: { children: ReactNode }) {
    const [mode, setMode] = useState<"light" | "dark">("light");
    const theme = useMemo(
        () => (mode === "light" ? lightTheme : darkTheme),
        [mode],
    );
    const toggle = () => setMode((m) => (m === "light" ? "dark" : "light"));
    return (
        <ColorModeCtx.Provider value={{ toggle }}>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                {children}
            </ThemeProvider>
        </ColorModeCtx.Provider>
    );
}
