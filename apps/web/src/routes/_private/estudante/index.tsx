import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/estudante/")({
    component: EstudanteHome,
});

export default function EstudanteHome() {
    return <h1>Home do estudante</h1>;
}
