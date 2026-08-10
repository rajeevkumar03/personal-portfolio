// TODO: empty by design — see the primary project's data file for context.
export interface Talk {
  id: string;
  title: string;
  venue: string;
  year?: number;
  url?: string;
}

export const talks: Talk[] = [];
