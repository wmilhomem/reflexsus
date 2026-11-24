export interface LeadInput {
  name: string;
  whatsapp: string;
  businessType: string;
  source?: string;
}

export interface LeadRecord extends LeadInput {
  id: string;
  created_at: string;
}

export interface LeadRepository {
  saveLead(input: LeadInput): Promise<LeadRecord>;
  listLeads(): Promise<LeadRecord[]>;
}

const STORAGE_KEY = "leads";

function generateLeadId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * LocalStorage adapter for leads.
 * To migrate to Supabase or Firebase, implement `LeadRepository` in a new adapter
 * (e.g., `supabaseLeadsAdapter`) and swap `leadsRepository` export below.
 */
class LocalStorageLeadsAdapter implements LeadRepository {
  async listLeads(): Promise<LeadRecord[]> {
    if (typeof window === "undefined") return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(
        (item): item is LeadRecord =>
          typeof item === "object" &&
          item !== null &&
          typeof (item as LeadRecord).id === "string" &&
          typeof (item as LeadRecord).name === "string" &&
          typeof (item as LeadRecord).whatsapp === "string" &&
          typeof (item as LeadRecord).businessType === "string" &&
          typeof (item as LeadRecord).created_at === "string"
      );
    } catch {
      return [];
    }
  }

  async saveLead(input: LeadInput): Promise<LeadRecord> {
    const existing = await this.listLeads();
    const record: LeadRecord = {
      id: generateLeadId(),
      name: input.name.trim(),
      whatsapp: input.whatsapp.trim(),
      businessType: input.businessType,
      source: input.source ?? "landing_form",
      created_at: new Date().toISOString(),
    };

    const updated = [record, ...existing];
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    }

    return record;
  }
}

export const leadsRepository: LeadRepository = new LocalStorageLeadsAdapter();
