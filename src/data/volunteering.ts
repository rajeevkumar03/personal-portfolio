// TODO: empty by design — see the primary project's data file for context.
export interface VolunteeringEntry {
  id: string;
  organization: string;
  role: string;
  description?: string;
}

export const volunteering: VolunteeringEntry[] = [];
