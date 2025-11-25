export type ChecklistAnswer = "SIM" | "NAO" | "NA";

export interface ChecklistItem {
  id: string;
  question: string;
  answer: ChecklistAnswer;
  comment?: string;
  section?: string;
}

export interface CompanyInfo {
  razaoSocial?: string;
  nomeFantasia?: string;
  cnpj?: string;
  endereco?: string;
  responsavelTecnico?: string;
}

export interface ChecklistDocument {
  id: string;
  title?: string;
  company: CompanyInfo;
  checklist: ChecklistItem[];
  createdAt: string;
  updatedAt?: string;
  manualPdf?: any;
}
