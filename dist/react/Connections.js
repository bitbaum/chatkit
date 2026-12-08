"use client";
import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
export const DEFAULT_CONNECTED_PROVIDERS_LABELS = {
    title: "Your connected providers",
    available: "Available through your linked account. Choose whether this app may use one.",
    origin: (app, date) => `Added in ${app} · ${date}`,
    use: "Review access",
    manage: "Manage access",
    dashboard: "See AI usage and limits",
    empty: "No providers connected to this identity yet.",
    loading: "Checking your connections…",
    retry: "Try again",
    privacy: "Your provider key stays in its vault. Connecting lets this app request answers within the limits you approve.",
};
export function ConnectedProviders({ connections, onReview, dashboardHref, loading = false, error, onRetry, labels, }) {
    const t = { ...DEFAULT_CONNECTED_PROVIDERS_LABELS, ...labels };
    return (_jsxs("section", { className: "ck-connections", "aria-label": t.title, "aria-busy": loading, "data-connected-providers": true, children: [_jsxs("div", { className: "ck-connections-heading", children: [_jsx("h3", { children: t.title }), _jsx("p", { children: t.available })] }), loading ? (_jsx("p", { role: "status", children: t.loading })) : error ? (_jsxs("div", { role: "alert", children: [_jsx("p", { children: error }), onRetry && (_jsx("button", { type: "button", className: "ck-connection-action", onClick: onRetry, children: t.retry }))] })) : connections.length === 0 ? (_jsx("p", { children: t.empty })) : (_jsx("ul", { className: "ck-connections-list", children: connections.map((connection) => (_jsxs("li", { children: [_jsxs("div", { className: "ck-connection-description", children: [_jsxs("strong", { children: [connection.label, " ", _jsx("span", { className: "ck-connection-hint", children: connection.hint })] }), _jsx("p", { children: t.origin(connection.addedIn, connection.addedAt) }), connection.enabledHere && connection.model && (_jsx("p", { className: "ck-connection-model", children: connection.model }))] }), _jsx("button", { type: "button", className: "ck-connection-action", onClick: () => onReview(connection.id), children: connection.enabledHere ? t.manage : t.use })] }, connection.id))) })), _jsx("p", { className: "ck-connections-privacy", children: t.privacy }), dashboardHref && (_jsx("a", { className: "ck-connection-dashboard", href: dashboardHref, children: t.dashboard }))] }));
}
export function AiUsageDashboard({ summary, rows, onManage, onRevoke, labels, }) {
    return (_jsxs("section", { className: "ck-connections", "aria-label": labels.title, "data-ai-usage-dashboard": true, children: [_jsxs("header", { className: "ck-ai-summary", children: [_jsx("h2", { children: summary.title }), _jsx("strong", { children: summary.remaining }), _jsx("p", { children: summary.period }), _jsx("p", { children: summary.detail })] }), rows.length === 0 ? (_jsx("p", { children: labels.empty })) : (_jsx("ul", { className: "ck-connections-list", children: rows.map((row) => (_jsxs("li", { className: "ck-ai-usage-row", children: [_jsxs("div", { className: "ck-connection-description", children: [_jsx("strong", { children: row.app }), _jsxs("p", { children: [row.provider, " \u00B7 ", row.model] }), _jsxs("dl", { className: "ck-ai-usage-facts", children: [_jsxs("div", { children: [_jsx("dt", { children: labels.calls }), _jsx("dd", { children: row.calls })] }), _jsxs("div", { children: [_jsx("dt", { children: labels.spent }), _jsx("dd", { children: row.spent })] }), _jsxs("div", { children: [_jsx("dt", { children: labels.limit }), _jsx("dd", { children: row.limit })] })] }), row.pending && _jsx("p", { role: "status", children: row.pending })] }), _jsxs("div", { className: "ck-connection-actions", children: [_jsx("button", { type: "button", className: "ck-connection-action", onClick: () => onManage(row.id), children: labels.manage }), row.enabled ? (_jsx(RevokeButton, { id: row.id, label: labels.revoke, onRevoke: onRevoke })) : (_jsx("span", { children: labels.revoked }))] })] }, row.id))) }))] }));
}
import { useState } from "react";
function RevokeButton({ id, label, onRevoke, }) {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState(null);
    return (_jsxs(_Fragment, { children: [_jsx("button", { type: "button", className: "ck-connection-action", disabled: busy, "aria-busy": busy, onClick: async () => {
                    setBusy(true);
                    setError(null);
                    try {
                        await onRevoke(id);
                    }
                    catch (e) {
                        setError(e instanceof Error ? e.message : "Could not revoke access. Try again.");
                    }
                    finally {
                        setBusy(false);
                    }
                }, children: label }), error && _jsx("p", { role: "alert", children: error })] }));
}
//# sourceMappingURL=Connections.js.map