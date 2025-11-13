import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/gestor/")({
    component: GestorHome,
});

export default function GestorHome() {
    return <h1>Home gestor</h1>;
}
