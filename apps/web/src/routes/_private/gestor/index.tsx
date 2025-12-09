
import * as React from "react";
import { createFileRoute } from "@tanstack/react-router";

import { useAuth } from "../../../lib/hooks/useAuth";
import { useRouter } from "@tanstack/react-router";

export const Route = createFileRoute("/_private/gestor/")({
    component: GestorHome,
});

export default function GestorHome() {
    const { user } = useAuth();
    const router = useRouter();

    // Assume 'instituicaoId' or similar property on user, adjust as needed
    React.useEffect(() => {
        // If user exists and has no instituição allocated, redirect
        if (user && !user.instituicaoId) {
            router.navigate({ to: "/gestor/instituicao/criar" });
        }
    }, [user, router]);

    return <h1>Home gestor</h1>;
}
