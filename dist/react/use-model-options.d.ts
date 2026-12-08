import { type ReactNode } from "react";
import { type ModelCheck, type ModelChoice, type ModelPlan, type ModelSheetLabels, type ModelVendor } from "./ModelSheet.js";
export type StoredModelChoice = {
    own: ModelChoice | null;
    pick: string;
};
type Store = {
    read: () => StoredModelChoice;
    write: (next: StoredModelChoice) => void;
    subscribe: (listener: () => void) => () => void;
};
/** One stable store per key. Blocked/full storage degrades to memory for this page. */
export declare function modelChoiceStore(storageKey: string): Store;
/** Local BYOK transport fields. Central connections never store a raw key here. */
export declare function modelChoiceFields(storageKey: string): {
    own?: ModelChoice;
    prefer?: string;
};
export declare function ModelNudge({ text, action, onOpen, }: {
    text: string;
    action: string;
    onOpen: () => void;
}): import("react").JSX.Element;
export type ModelOptions = {
    chip: ReactNode;
    sheet: ReactNode;
    open: () => void;
    own: ModelChoice | null;
    pick: string;
    fields: () => {
        own?: ModelChoice;
        prefer?: string;
    };
    nudge: (text: string, action: string) => ReactNode;
};
export declare function useModelOptions({ storageKey, vendors, checkUrl, freeUrl, check, plan, compareHref, served, format, chipLabel, labels, }: {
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
}): ModelOptions;
export {};
//# sourceMappingURL=use-model-options.d.ts.map