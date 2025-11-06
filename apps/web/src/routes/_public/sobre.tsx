import { Typography } from "@mui/material";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_public/sobre")({
    component: Sobre,
    head: () => ({
        meta: [
            {
                title: "Visus - Sobre",
            },
        ],
    }),
});

function Sobre() {
    return <Typography>Sobre o projeto Visus.</Typography>;
}
