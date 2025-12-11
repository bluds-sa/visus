// apps/web/src/routes/_private/gestor/index.tsx

import { createFileRoute, useRouter } from "@tanstack/react-router";
// 👇 Importa o hook gerado pelo Kubb (@visus/api)
import { useGetGestorByEmail } from "@visus/api";
import * as React from "react";
import { authStorage } from "../../../lib/api/auth";
import { useAuth } from "../../../lib/hooks/useAuth";

export const Route = createFileRoute("/_private/gestor/")({
    component: GestorHome,
});

export default function GestorHome() {
    const { user } = useAuth();
    const router = useRouter();

    const token = authStorage.getToken();
    const email = user?.email ?? "";

    // 🔥 Chama o GET /gestor?email=...
    const {
        data: gestor,
        isLoading,
        isError,
    } = useGetGestorByEmail(
        // 👉 Ajusta aqui para o campo certo do request (normalmente { email })
        { email },
        {
            // Config da query (React Query)
            query: {
                enabled: !!email && !!token, // só busca se tiver email + token
            },
            // Config do cliente HTTP (headers, etc.)
            client: {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            },
        },
    );

    React.useEffect(() => {
        // Se ainda não sabemos quem é o usuário, não faz nada
        if (!email) return;
        // Ainda carregando o gestor? espera
        if (isLoading) return;
        // Se deu erro, você pode tratar de outra forma (logout, toast, etc.)
        if (isError) return;

        // ✅ Quando a resposta chegar:
        // Aqui assumo que o backend devolve algo como:
        // { id, email, instituicao: { ... } | null }
        if (gestor && !gestor.instituicao) {
            // Sem instituição vinculada -> redireciona para criar
            router.navigate({
                to: "/gestor/instituicao/criar", // 👈 rota certa no namespace _private
            });
        }
    }, [email, isLoading, isError, gestor, router]);

    return <h1>Home gestor</h1>;
}
