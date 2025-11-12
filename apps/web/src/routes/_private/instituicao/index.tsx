import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/instituicao/")({
    component: RouteComponent,
});

function RouteComponent() {
    return <div>Hello "/_private/_common/_home/instituicao"!</div>;
}
