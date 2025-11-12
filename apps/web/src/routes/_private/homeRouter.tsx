import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/_private/homeRouter")({
    component: HomeRedirect,
});

function HomeRedirect() {
    const navigate = useNavigate();

    useEffect(() => {
        const currentRole = localStorage.getItem("role") || "ESTUDANTE";

        switch (currentRole) {
            case "ESTUDANTE":
                navigate({
                    to: "/estudante/estudanteHome",
                });
                break;
            case "EDUCADOR":
                navigate({
                    to: "/educador/educadorHome",
                });
                break;
            case "GESTOR":
                navigate({ to: "/gestor/gestorHome" });
                break;
            default:
                navigate({
                    to: "/estudante/estudanteHome",
                });
        }
    }, [navigate]);

    return null;
}
