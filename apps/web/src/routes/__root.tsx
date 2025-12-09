import { createRootRoute, HeadContent, Outlet } from "@tanstack/react-router";
import { AuthProvider } from "../contexts/AuthContext";

export const Route = createRootRoute({ component: Root });

function Root() {
    return (
        <AuthProvider>
            <HeadContent />
            <Outlet />
        </AuthProvider>
    );
}
