import { createRootRoute, HeadContent, Outlet } from "@tanstack/react-router";
import { AuthProvider } from "../contexts/AuthContext";
import { AccessibilityProvider } from "../contexts/AccessibilityContext";

export const Route = createRootRoute({ component: Root });

function Root() {
    return (
        <AuthProvider>
            <AccessibilityProvider>
                <HeadContent />
                <Outlet />
            </AccessibilityProvider>
        </AuthProvider>
    );
}
