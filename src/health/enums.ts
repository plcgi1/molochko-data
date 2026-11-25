import { DISEASES_ENUM } from '../event/enums';

// Исход случая болезни
export enum DISEASE_CASE_OUTCOME_ENUM {
  inTreatment = 'inTreatment', // лечится
  cured = 'cured', // выздоровела
  relapse = 'relapse', // рецидив
  chronic = 'chronic', // хронический
  died = 'died', // пала
  culled = 'culled', // выбыла
  unknown = 'unknown', // перенесён из старого курса лечения
}

// Outcomes a user sets by hand; died by a disposal and culled are set by the disposal event
export const DISEASE_CASE_MANUAL_OUTCOMES = [
  DISEASE_CASE_OUTCOME_ENUM.cured,
  DISEASE_CASE_OUTCOME_ENUM.relapse,
  DISEASE_CASE_OUTCOME_ENUM.chronic,
  DISEASE_CASE_OUTCOME_ENUM.died,
];

export enum DISEASE_SEVERITY_ENUM {
  mild = 'mild', // лёгкая
  moderate = 'moderate', // средняя
  severe = 'severe', // тяжёлая
}

export enum DISEASE_CASE_SOURCE_ENUM {
  event = 'event',
  migrated = 'migrated',
}

// Место болезни: четверть вымени (LF, RF, LR, RR) или конечность (LF, RF, LH, RH)
export enum LOCALIZATION_ENUM {
  LF = 'LF', // левая передняя
  RF = 'RF', // правая передняя
  LR = 'LR', // левая задняя четверть
  RR = 'RR', // правая задняя четверть
  LH = 'LH', // левая задняя конечность
  RH = 'RH', // правая задняя конечность
}

// Diseases recorded with a localization; any other disease has none
export const DISEASE_LOCALIZATION: Partial<Record<DISEASES_ENUM, LOCALIZATION_ENUM[]>> = {
  [DISEASES_ENUM.MASTITIS]: [
    LOCALIZATION_ENUM.LF,
    LOCALIZATION_ENUM.RF,
    LOCALIZATION_ENUM.LR,
    LOCALIZATION_ENUM.RR,
  ],
  [DISEASES_ENUM.LAMENESS]: [
    LOCALIZATION_ENUM.LF,
    LOCALIZATION_ENUM.RF,
    LOCALIZATION_ENUM.LH,
    LOCALIZATION_ENUM.RH,
  ],
};

// Взрослые / молодняк
export enum ANIMAL_COHORT_ENUM {
  adult = 'adult',
  young = 'young',
}

export enum DISEASE_COHORT_ENUM {
  adult = 'adult',
  young = 'young',
  all = 'all',
}

// Codes of DISEASES_ENUM that are not diseases: a protocol with one creates no case
export const SERVICE_DISEASE_CODES = [
  DISEASES_ENUM.PREVENTION,
  DISEASES_ENUM.VACCTINATION,
  DISEASES_ENUM.DEHORNING,
  DISEASES_ENUM.HEALTHY,
  DISEASES_ENUM.SYNCHRONIZATION,
];

// Diseases a diagnosis may have and the animals they apply to. `temperature` is a sign, not a
// disease, so it is neither here nor in SERVICE_DISEASE_CODES
export const DISEASE_COHORT: Partial<Record<DISEASES_ENUM, DISEASE_COHORT_ENUM>> = {
  [DISEASES_ENUM.MASTITIS]: DISEASE_COHORT_ENUM.adult,
  [DISEASES_ENUM.METRITIS]: DISEASE_COHORT_ENUM.adult,
  [DISEASES_ENUM.PARESIS]: DISEASE_COHORT_ENUM.adult,
  [DISEASES_ENUM.ABOMASUM_DISPLACEMENT]: DISEASE_COHORT_ENUM.adult,
  [DISEASES_ENUM.KETOSIS]: DISEASE_COHORT_ENUM.adult,
  [DISEASES_ENUM.ATONY]: DISEASE_COHORT_ENUM.adult,
  [DISEASES_ENUM.METABOLIC_DISEASE]: DISEASE_COHORT_ENUM.adult,
  [DISEASES_ENUM.DIPEPSIA]: DISEASE_COHORT_ENUM.young,
  [DISEASES_ENUM.NAVEL_DISEASE]: DISEASE_COHORT_ENUM.young,
  [DISEASES_ENUM.PNEUMONIA]: DISEASE_COHORT_ENUM.all,
  [DISEASES_ENUM.DIARRHEA]: DISEASE_COHORT_ENUM.all,
  [DISEASES_ENUM.LAMENESS]: DISEASE_COHORT_ENUM.all,
  [DISEASES_ENUM.INJURY]: DISEASE_COHORT_ENUM.all,
  [DISEASES_ENUM.TYMPANY]: DISEASE_COHORT_ENUM.all,
  [DISEASES_ENUM.CONJUNCTEVITIS]: DISEASE_COHORT_ENUM.all,
  [DISEASES_ENUM.OTHER]: DISEASE_COHORT_ENUM.all,
};
