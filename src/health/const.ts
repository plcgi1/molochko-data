import { DISEASES_ENUM } from '../event/enums';
import { ANIMAL_COHORT_ENUM } from './enums';

// What the incidence of a disease is divided by
export enum DISEASE_BASE_ENUM {
  calving = 'calving', // calvings of the month with a case within `window` days after the calving
  herd = 'herd', // average animals of the risk group present in the month, by days
  birth = 'birth', // animals born in the month with a case within `window` days of birth
}

// Risk group of a `herd` disease
export enum HEALTH_RISK_GROUP_ENUM {
  adult = 'adult', // females that gave birth at least once
  females = 'females', // all females older than `months`
}

// Adults: four diseases per 100 calvings, every other per 100 adult females; young stock: per 100 births
// (user decision 2026-11-24)
const CALVING_DISEASES = [
  DISEASES_ENUM.METRITIS,
  DISEASES_ENUM.KETOSIS,
  DISEASES_ENUM.PARESIS,
  DISEASES_ENUM.ABOMASUM_DISPLACEMENT,
];

export const diseaseBase = (code: DISEASES_ENUM, cohort: ANIMAL_COHORT_ENUM): DISEASE_BASE_ENUM => {
  if (cohort === ANIMAL_COHORT_ENUM.young) return DISEASE_BASE_ENUM.birth;
  return CALVING_DISEASES.includes(code) ? DISEASE_BASE_ENUM.calving : DISEASE_BASE_ENUM.herd;
};

export const DISEASE_BASE: Record<ANIMAL_COHORT_ENUM, Record<DISEASES_ENUM, DISEASE_BASE_ENUM>> = {
  [ANIMAL_COHORT_ENUM.adult]: Object.fromEntries(
    Object.values(DISEASES_ENUM).map((code) => [code, diseaseBase(code, ANIMAL_COHORT_ENUM.adult)]),
  ) as Record<DISEASES_ENUM, DISEASE_BASE_ENUM>,
  [ANIMAL_COHORT_ENUM.young]: Object.fromEntries(
    Object.values(DISEASES_ENUM).map((code) => [code, diseaseBase(code, ANIMAL_COHORT_ENUM.young)]),
  ) as Record<DISEASES_ENUM, DISEASE_BASE_ENUM>,
};

// One entry per disease: adults of a `herd` disease read `who`/`months`, a `calving` or `birth` disease reads
// `window`. A disease of both cohorts may hold both parts
export type THealthRisk = {
  window?: number; // days after calving or birth
  who?: HEALTH_RISK_GROUP_ENUM;
  months?: number; // age of `females`
};

// Both borders or none; alarm above target
export type THealthNorm = { target: number; alarm: number };

export type THealthProfile = {
  youngAgeDays?: number | null; // an animal younger than this is young stock
  bands?: number[]; // borders of the periods after calving, ascending days
  youngBands?: number[]; // borders of the age periods of young stock, ascending days
  risk?: Partial<Record<DISEASES_ENUM, THealthRisk>>;
  norms?: Partial<Record<ANIMAL_COHORT_ENUM, Partial<Record<DISEASES_ENUM, THealthNorm>>>>;
};

// Cattle values of docs/species-defaults.md section 2.5; a norm without a published pair is not set
export const CATTLE_HEALTH_DEFAULTS: Required<THealthProfile> = {
  youngAgeDays: 180,
  bands: [7, 21, 60, 150, 305],
  youngBands: [7, 14, 30, 60, 90],
  risk: {
    [DISEASES_ENUM.METRITIS]: { window: 21 },
    [DISEASES_ENUM.KETOSIS]: { window: 21 },
    [DISEASES_ENUM.PARESIS]: { window: 3 },
    [DISEASES_ENUM.ABOMASUM_DISPLACEMENT]: { window: 30 },
    [DISEASES_ENUM.MASTITIS]: { who: HEALTH_RISK_GROUP_ENUM.adult },
    [DISEASES_ENUM.LAMENESS]: { who: HEALTH_RISK_GROUP_ENUM.females, months: 12 },
    [DISEASES_ENUM.PNEUMONIA]: { who: HEALTH_RISK_GROUP_ENUM.adult, window: 60 },
    [DISEASES_ENUM.DIARRHEA]: { window: 60 },
    [DISEASES_ENUM.NAVEL_DISEASE]: { window: 14 },
  },
  norms: {
    [ANIMAL_COHORT_ENUM.adult]: {
      [DISEASES_ENUM.ABOMASUM_DISPLACEMENT]: { target: 3, alarm: 6 },
      [DISEASES_ENUM.PARESIS]: { target: 2, alarm: 5 },
      [DISEASES_ENUM.KETOSIS]: { target: 3, alarm: 8 },
    },
    [ANIMAL_COHORT_ENUM.young]: {},
  },
};
