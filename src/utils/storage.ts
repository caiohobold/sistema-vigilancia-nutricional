import { ChecklistDocument } from "../types/checklist";

const STORAGE_KEY = "vs_nutricao:checklists";

export function loadAll(): ChecklistDocument[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function save(doc: ChecklistDocument) {
  const all = loadAll();
  const idx = all.findIndex((d) => d.id === doc.id);
  if (idx >= 0) all[idx] = doc;
  else all.push(doc);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function loadById(id: string) {
  return loadAll().find((d) => d.id === id);
}
