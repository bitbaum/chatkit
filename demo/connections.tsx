import { useState } from "react";
import { createRoot } from "react-dom/client";
import { AiUsageDashboard, ConnectedProviders } from "../src/react/Connections.js";
import { Sheet } from "../src/react/Sheet.js";

function Fixture() {
  const [review, setReview] = useState<string | null>(null);
  const [enabled, setEnabled] = useState(false);
  return (
    <main className="demo-connections">
      <h1>Connected AI · demonstration data</h1>
      <ConnectedProviders
        connections={[
          {
            id: "provider-one",
            label: "Provider One",
            hint: "…demo",
            addedIn: "Origin app",
            addedAt: "8 December",
            enabledHere: enabled,
            model: "Example model",
          },
        ]}
        onReview={setReview}
        dashboardHref="#usage"
      />
      <div id="usage">
        <AiUsageDashboard
          summary={{
            title: "Your AI allowance",
            remaining: "CHF 8.40 remaining",
            period: "This month · resets 1 January",
            detail:
              "CHF 1.60 used or reserved. These limits cover connected app requests, not use elsewhere at the provider.",
          }}
          rows={[
            {
              id: "provider-one",
              app: "Everyday app",
              provider: "Provider One",
              model: "Example model",
              calls: "12",
              spent: "CHF 1.60",
              limit: "CHF 10",
              pending: "One request is still reserved until its usage is known.",
              enabled,
            },
          ]}
          onManage={setReview}
          onRevoke={async () => setEnabled(false)}
          labels={{
            title: "AI usage",
            manage: "Manage access",
            revoke: "Revoke access",
            revoked: "Access off",
            empty: "No app use yet",
            calls: "Requests",
            spent: "Used or reserved",
            limit: "Monthly cap",
          }}
        />
      </div>
      <Sheet
        open={Boolean(review)}
        title="Review access"
        closeLabel="Close"
        onClose={() => setReview(null)}
      >
        <p>
          This app may use Provider One within a monthly CHF 10 cap. Your key stays in the vault.
          You can revoke access at any time.
        </p>
        <button
          type="button"
          className="ck-connection-action"
          onClick={() => {
            setEnabled(true);
            setReview(null);
          }}
        >
          Allow this app
        </button>
      </Sheet>
    </main>
  );
}

export function mountConnectionsFixture() {
  const element = document.getElementById("connections");
  if (element) createRoot(element).render(<Fixture />);
}
