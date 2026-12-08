"use client";

// Reconciled with the published 0.50.0 runtime and public declarations.
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  ModelChip,
  ModelSheet,
  type ModelCheck,
  type ModelChoice,
  type ModelPlan,
  type ModelSheetLabels,
  type ModelVendor,
} from "./ModelSheet.js";

export type StoredModelChoice = { own: ModelChoice | null; pick: string };
type Store = {
  read: () => StoredModelChoice;
  write: (next: StoredModelChoice) => void;
  subscribe: (listener: () => void) => () => void;
};
const NOTHING: StoredModelChoice = { own: null, pick: "" };
const stores = new Map<string, Store>();
function parse(raw: string | null): StoredModelChoice {
  if (!raw) return NOTHING;
  try {
    const v = JSON.parse(raw);
    const o = v?.own;
    const own =
      o &&
      typeof o.vendor === "string" &&
      typeof o.key === "string" &&
      typeof o.model === "string" &&
      o.key &&
      o.model
        ? { vendor: o.vendor, key: o.key, model: o.model }
        : null;
    const pick = typeof v?.pick === "string" ? v.pick.slice(0, 200) : "";
    return own || pick ? { own, pick } : NOTHING;
  } catch {
    return NOTHING;
  }
}

/** One stable store per key. Blocked/full storage degrades to memory for this page. */
export function modelChoiceStore(storageKey: string): Store {
  const existing = stores.get(storageKey);
  if (existing) return existing;
  const listeners = new Set<() => void>();
  let raw: string | null | undefined;
  let value = NOTHING;
  const storage = () => {
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  };
  const load = () => {
    let now: string | null;
    try {
      now = storage()?.getItem(storageKey) ?? null;
    } catch {
      return value;
    }
    if (now !== raw) {
      raw = now;
      value = parse(now);
    }
    return value;
  };
  const store: Store = {
    read: () => (raw === undefined ? load() : value),
    write(next) {
      const empty = !next.own && !next.pick;
      const text = empty ? null : JSON.stringify(next);
      raw = text;
      value = empty ? NOTHING : next;
      try {
        if (text === null) storage()?.removeItem(storageKey);
        else storage()?.setItem(storageKey, text);
      } catch {
        /* page memory remains usable */
      }
      listeners.forEach((l) => l());
    },
    subscribe(listener) {
      listeners.add(listener);
      const onStorage = (e: StorageEvent) => {
        if (e.key !== null && e.key !== storageKey) return;
        raw = undefined;
        load();
        listener();
      };
      const w = globalThis.window;
      w?.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        w?.removeEventListener("storage", onStorage);
      };
    },
  };
  stores.set(storageKey, store);
  return store;
}

/** Local BYOK transport fields. Central connections never store a raw key here. */
export function modelChoiceFields(storageKey: string): { own?: ModelChoice; prefer?: string } {
  const { own, pick } = modelChoiceStore(storageKey).read();
  if (own) return { own };
  return pick ? { prefer: pick } : {};
}
async function postCheck(url: string, vendor: string, key: string): Promise<ModelCheck> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ vendor, key }),
    });
    return (await res.json()) as ModelCheck;
  } catch {
    return { ok: false, reachable: false };
  }
}
export function ModelNudge({
  text,
  action,
  onOpen,
}: {
  text: string;
  action: string;
  onOpen: () => void;
}) {
  return (
    <p className="ck-model-nudge" data-model-nudge>
      <span>{text}</span>
      <button type="button" onClick={onOpen}>
        {action}
      </button>
    </p>
  );
}
export type ModelOptions = {
  chip: ReactNode;
  sheet: ReactNode;
  open: () => void;
  own: ModelChoice | null;
  pick: string;
  fields: () => { own?: ModelChoice; prefer?: string };
  nudge: (text: string, action: string) => ReactNode;
};
export function useModelOptions({
  storageKey,
  vendors,
  checkUrl = "/api/model/check",
  freeUrl = "/api/model/free",
  check,
  plan,
  compareHref,
  served,
  format,
  chipLabel = "Model",
  labels,
}: {
  storageKey: string;
  vendors: readonly ModelVendor[];
  checkUrl?: string;
  freeUrl?: string | null;
  check?: (vendor: string, key: string) => Promise<ModelCheck>;
  plan?: ModelPlan;
  compareHref?: string;
  served?: string | null;
  format?: (id: string) => string;
  chipLabel?: string;
  labels?: Partial<ModelSheetLabels>;
}): ModelOptions {
  const store = useMemo(() => modelChoiceStore(storageKey), [storageKey]);
  const stored = useSyncExternalStore(store.subscribe, store.read, () => NOTHING);
  const allowed = useMemo(() => new Set(vendors.map((v) => v.id)), [vendors]);
  const own = stored.own && allowed.has(stored.own.vendor) ? stored.own : null;
  const pick = stored.pick;
  const [isOpen, setOpen] = useState(false);
  const [free, setFree] = useState<string[]>([]);
  useEffect(() => {
    if (!isOpen || !freeUrl || free.length) return;
    let gone = false;
    fetch(freeUrl)
      .then((r) => (r.ok ? r.json() : null))
      .then((body) => {
        if (gone || !Array.isArray(body?.models)) return;
        setFree(
          body.models.filter((m: unknown): m is string => typeof m === "string").slice(0, 12),
        );
      })
      .catch(() => undefined);
    return () => {
      gone = true;
    };
  }, [isOpen, freeUrl, free.length]);
  const open = useCallback(() => setOpen(true), []);
  const fields = useCallback(() => {
    const now = store.read();
    if (now.own && allowed.has(now.own.vendor)) return { own: now.own };
    return now.pick ? { prefer: now.pick } : {};
  }, [store, allowed]);
  const runCheck = useMemo(
    () => check ?? ((vendor: string, key: string) => postCheck(checkUrl, vendor, key)),
    [check, checkUrl],
  );
  const strong = Boolean(own) || Boolean(plan?.active);
  return {
    chip: (
      <ModelChip
        model={own?.model}
        label={chipLabel}
        picked={pick}
        served={served}
        format={format}
        answeredBy={labels?.answeredBy}
        onOpen={open}
      />
    ),
    sheet: isOpen ? (
      <ModelSheet
        open
        onClose={() => setOpen(false)}
        vendors={vendors}
        current={own}
        check={runCheck}
        onSave={(choice) => store.write({ own: choice, pick: store.read().pick })}
        onClear={() => store.write({ own: null, pick: store.read().pick })}
        freeModels={free}
        freePick={pick}
        onFreePick={(model) => store.write({ own: store.read().own, pick: model })}
        compareHref={compareHref}
        plan={plan}
        format={format}
        labels={labels}
      />
    ) : null,
    open,
    own,
    pick,
    fields,
    nudge: (text, action) =>
      strong ? null : <ModelNudge text={text} action={action} onOpen={open} />,
  };
}
