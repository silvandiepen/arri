import type { EnergyLevel } from './Dog'

export type PurebredFilterValue = 'any' | 'true' | 'false' | 'unknown'

export interface CompatibilityFilters {
  kids: boolean
  dogs: boolean
  cats: boolean
}

export interface DogFiltersState {
  query: string
  breeds: string[]
  energyLevels: EnergyLevel[]
  purebred: PurebredFilterValue
  goodWith: CompatibilityFilters
}

export function createDogFiltersState(): DogFiltersState {
  return {
    query: '',
    breeds: [],
    energyLevels: [],
    purebred: 'any',
    goodWith: {
      kids: false,
      dogs: false,
      cats: false,
    },
  }
}
