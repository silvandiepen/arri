
export const EnergyLevel = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high'
}
export type EnergyLevel = Lowercase<keyof typeof EnergyLevel>;

export interface Dog {
  id: number;
  name: string;
  image: string;
  breeds: string[];
  isPurebred: boolean | null;
  breedNotes: string | null;
  birthDate: string | null;
  ageEstimate: string | null;
  intakeDate: string;
  bio: string;
  character: string;
  behaviour: string;
  goodWithKids: boolean | null;
  goodWithDogs: boolean | null;
  goodWithCats: boolean | null;
  energyLevel: EnergyLevel;
  timeline?: DogTimelineEntry[];
}

export interface DogTimelineEntry {
  date: string;
  action: string;
}
