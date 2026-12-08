"use client";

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

export const DEFAULT_CONNECTED_PROVIDERS_LABELS: ConnectedProvidersLabels = {
  title: "Your connected providers",
  available: "Available through your linked account. Choose whether this app may use one.",
  origin: (app, date) => `Added in ${app} · ${date}`,
  use: "Review access",
  manage: "Manage access",
  dashboard: "See AI usage and limits",
  empty: "No providers connected to this identity yet.",
  loading: "Checking your connections…",
  retry: "Try again",
  privacy:
    "Your provider key stays in its vault. Connecting lets this app request answers within the limits you approve.",
};

export function ConnectedProviders({
  connections,
  onReview,
  dashboardHref,
  loading = false,
  error,
  onRetry,
  labels,
}: {
  connections: readonly ConnectedProvider[];
  onReview: (connectionId: string) => void;
  dashboardHref?: string;
  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;
  labels?: Partial<ConnectedProvidersLabels>;
}) {
  const t = { ...DEFAULT_CONNECTED_PROVIDERS_LABELS, ...labels };
  return (
    <section
      className="ck-connections"
      aria-label={t.title}
      aria-busy={loading}
      data-connected-providers
    >
      <div className="ck-connections-heading">
        <h3>{t.title}</h3>
        <p>{t.available}</p>
      </div>
      {loading ? (
        <p role="status">{t.loading}</p>
      ) : error ? (
        <div role="alert">
          <p>{error}</p>
          {onRetry && (
            <button type="button" className="ck-connection-action" onClick={onRetry}>
              {t.retry}
            </button>
          )}
        </div>
      ) : connections.length === 0 ? (
        <p>{t.empty}</p>
      ) : (
        <ul className="ck-connections-list">
          {connections.map((connection) => (
            <li key={connection.id}>
              <div className="ck-connection-description">
                <strong>
                  {connection.label} <span className="ck-connection-hint">{connection.hint}</span>
                </strong>
                <p>{t.origin(connection.addedIn, connection.addedAt)}</p>
                {connection.enabledHere && connection.model && (
                  <p className="ck-connection-model">{connection.model}</p>
                )}
              </div>
              <button
                type="button"
                className="ck-connection-action"
                onClick={() => onReview(connection.id)}
              >
                {connection.enabledHere ? t.manage : t.use}
              </button>
            </li>
          ))}
        </ul>
      )}
      <p className="ck-connections-privacy">{t.privacy}</p>
      {dashboardHref && (
        <a className="ck-connection-dashboard" href={dashboardHref}>
          {t.dashboard}
        </a>
      )}
    </section>
  );
}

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

export function AiUsageDashboard({
  summary,
  rows,
  onManage,
  onRevoke,
  labels,
}: {
  /** The host formats currencies and distinguishes known spend from reserved/unknown spend. */
  summary: { title: string; remaining: string; period: string; detail: string };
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
}) {
  return (
    <section className="ck-connections" aria-label={labels.title} data-ai-usage-dashboard>
      <header className="ck-ai-summary">
        <h2>{summary.title}</h2>
        <strong>{summary.remaining}</strong>
        <p>{summary.period}</p>
        <p>{summary.detail}</p>
      </header>
      {rows.length === 0 ? (
        <p>{labels.empty}</p>
      ) : (
        <ul className="ck-connections-list">
          {rows.map((row) => (
            <li key={row.id} className="ck-ai-usage-row">
              <div className="ck-connection-description">
                <strong>{row.app}</strong>
                <p>
                  {row.provider} · {row.model}
                </p>
                <dl className="ck-ai-usage-facts">
                  <div>
                    <dt>{labels.calls}</dt>
                    <dd>{row.calls}</dd>
                  </div>
                  <div>
                    <dt>{labels.spent}</dt>
                    <dd>{row.spent}</dd>
                  </div>
                  <div>
                    <dt>{labels.limit}</dt>
                    <dd>{row.limit}</dd>
                  </div>
                </dl>
                {row.pending && <p role="status">{row.pending}</p>}
              </div>
              <div className="ck-connection-actions">
                <button
                  type="button"
                  className="ck-connection-action"
                  onClick={() => onManage(row.id)}
                >
                  {labels.manage}
                </button>
                {row.enabled ? (
                  <RevokeButton id={row.id} label={labels.revoke} onRevoke={onRevoke} />
                ) : (
                  <span>{labels.revoked}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

import { useState } from "react";

function RevokeButton({
  id,
  label,
  onRevoke,
}: {
  id: string;
  label: string;
  onRevoke: (id: string) => Promise<void>;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  return (
    <>
      <button
        type="button"
        className="ck-connection-action"
        disabled={busy}
        aria-busy={busy}
        onClick={async () => {
          setBusy(true);
          setError(null);
          try {
            await onRevoke(id);
          } catch (e) {
            setError(e instanceof Error ? e.message : "Could not revoke access. Try again.");
          } finally {
            setBusy(false);
          }
        }}
      >
        {label}
      </button>
      {error && <p role="alert">{error}</p>}
    </>
  );
}
