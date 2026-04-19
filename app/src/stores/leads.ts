import { create } from "zustand";

export type LeadType =
  | "quiz"
  | "catalog_pdf"
  | "price_calc"
  | "callback"
  | "engineer_question";

export type LeadPayload = {
  type: LeadType;
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  modelSlug?: string;
  options?: Record<string, string | number | boolean>;
  utm?: Record<string, string | undefined>;
  createdAtISO: string;
};

type LeadState = {
  lastLead?: LeadPayload;
  saveLead: (lead: LeadPayload) => void;
};

const STORAGE_KEY = "barrel_sauna_leads_v1";

function safeRead() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as LeadPayload[];
  } catch {
    return [];
  }
}

function safeWrite(leads: LeadPayload[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  } catch {
    return;
  }
}

export const useLeadsStore = create<LeadState>((set) => ({
  saveLead: (lead) => {
    const list = safeRead();
    safeWrite([lead, ...list].slice(0, 200));
    set({ lastLead: lead });
  },
}));

