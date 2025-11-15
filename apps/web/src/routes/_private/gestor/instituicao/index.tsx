import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/gestor/instituicao/")({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/_private/gestor/instituicao/"!</div>;
}
