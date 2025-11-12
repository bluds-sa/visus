import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";

export const Route = createFileRoute("/_private/_common/_home/homeRouter")({
  component: HomeRedirect,
});

function HomeRedirect() {
  const navigate = useNavigate();

  useEffect(() => {
    const currentRole = localStorage.getItem("role") || "ESTUDANTE";

    switch (currentRole) {
      case "ESTUDANTE":
        navigate({ to: "/_private/_common/_home/_estudante/estudanteHome" });
        break;
      case "EDUCADOR":
        navigate({ to: "/_private/_common/_home/_educador/educadorHome" });
        break;
      case "GESTOR":
        navigate({ to: "/_private/_common/_home/_gestor/gestorHome" });
        break;
      default:
        navigate({ to: "/_private/_common/_home/_estudante/estudanteHome" });
    }
  }, [navigate]);

  return null;
}
