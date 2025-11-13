import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/educador/")({
    component: EducadorHome,
});

export default function EducadorHome() {
    return <h1>Home do educador</h1>;
}
