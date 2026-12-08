/** The connection experience is shared; products supply authenticated data and actions. */
export type ConnectedProvider = {
    id: string;
    label: string;
    hint: string;
    addedIn: string;
    addedAt: string;
    enabledHere: boolean;
    model?: string;
};
export type ConnectedProvidersLabels = {
    title: string;
    available: string;
    origin: (app: string, date: string) => string;
    use: string;
    manage: string;
    dashboard: string;
    empty: string;
    loading: string;
    retry: string;
    privacy: string;
};
export declare const DEFAULT_CONNECTED_PROVIDERS_LABELS: ConnectedProvidersLabels;
export declare function ConnectedProviders({ connections, onReview, dashboardHref, loading, error, onRetry, labels, }: {
    connections: readonly ConnectedProvider[];
    onReview: (connectionId: string) => void;
    dashboardHref?: string;
    loading?: boolean;
    error?: string | null;
    onRetry?: () => void;
    labels?: Partial<ConnectedProvidersLabels>;
}): import("react").JSX.Element;
export type AiUsageRow = {
    id: string;
    app: string;
    provider: string;
    model: string;
    calls: string;
    spent: string;
    limit: string;
    pending?: string;
    enabled: boolean;
};
export declare function AiUsageDashboard({ summary, rows, onManage, onRevoke, labels, }: {
    /** The host formats currencies and distinguishes known spend from reserved/unknown spend. */
    summary: {
        title: string;
        remaining: string;
        period: string;
        detail: string;
    };
    rows: readonly AiUsageRow[];
    onManage: (id: string) => void;
    onRevoke: (id: string) => Promise<void>;
    labels: {
        title: string;
        manage: string;
        revoke: string;
        revoked: string;
        empty: string;
        spent: string;
        limit: string;
        calls: string;
    };
}): import("react").JSX.Element;
//# sourceMappingURL=Connections.d.ts.map