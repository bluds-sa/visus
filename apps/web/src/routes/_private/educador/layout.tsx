import { createFileRoute } from "@tanstack/react-router";
import { EducadorSidebar } from "../-components/sidebar-educador"; // sidebar do educador
import { Layout } from "../layout"; // usa o layout padrão

export const Route = createFileRoute("/_private/educador")({
    component: () => <Layout Sidebar={<EducadorSidebar />} />,
});

export default function EducadorLayout() {
    return (
        
    )
}