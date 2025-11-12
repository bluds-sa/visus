import { createFileRoute } from "@tanstack/react-router";
import { EstudanteSidebar } from "../-components/sidebar-estudante"; // sidebar do educador
import { Layout } from "../layout"; // usa o layout padrão

export const Route = createFileRoute("/_private/educador/_layout")({
    component: () => <Layout Sidebar={<EstudanteSidebar />} />,
});
