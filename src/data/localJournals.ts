export interface DraftEntry {
  title: string;
  story: string;
  location: string;
  date: string;
  mood: string;
  weather: string;
  tags: string[];
}

export interface DraftJournal {
  id: string;
  title: string;
  destination: string;
  startDate: string;
  endDate: string;
  tripType: string;
  description: string;
  entries: DraftEntry[];
}

const key = "wanderlogue.journals.v1";

export function readJournals(): DraftJournal[] {
  const stored = JSON.parse(localStorage.getItem(key) ?? "[]");
  if (!Array.isArray(stored) || stored.some(j => typeof j?.id !== "string" || !Array.isArray(j.entries))) {
    throw new Error("Could not read journals in this browser.");
  }
  return stored;
}

export function saveJournal(journal: DraftJournal) {
  const others = readJournals().filter(item => item.id !== journal.id);
  localStorage.setItem(key, JSON.stringify([journal, ...others]));
}

export function removeJournal(id: string) {
  const others = readJournals().filter(item => item.id !== id);
  localStorage.setItem(key, JSON.stringify(others));
}

export function newEntry(location: string, date = ""): DraftEntry {
  return { title: "", story: "", location, date, mood: "", weather: "", tags: [] };
}
