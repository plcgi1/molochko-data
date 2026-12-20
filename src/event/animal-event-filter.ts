import { ANIMAL_GENDER_ENUM } from '../enums';
import { COW_STATUS_ENUM } from '../animals/enums';
import { EVENT_TYPES_ENUM } from './enums';

/*
  Offline fallback of the event menu: which event types an animal may get, by its status, gender
  and age only (no last event, no days since insemination). It is never milder than the backend
  by status and gender; it can be milder by timing, so the server may still refuse on send.

  const offered = filter(animals, eventType, rootOrgSettings.events)
*/

/** Event timings of the root organization's settings that the filter reads. */
export interface AnimalEventFilterSettings {
  minInsemenationAgeDays: number;
}

/** What the filter reads of an animal; `status` is a `COW_STATUS_ENUM` or bull status value. */
export interface AnimalEventFilterAnimal {
  dob: Date | string;
  gender: ANIMAL_GENDER_ENUM | string;
  status: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;

const INSEMINATION_STATUSES: string[] = [
  COW_STATUS_ENUM.heifer,
  COW_STATUS_ENUM.bred,
  COW_STATUS_ENUM.open,
  COW_STATUS_ENUM.fresh,
  COW_STATUS_ENUM.estrous,
];

/** Statuses a cow must have for each lifecycle event; a missing type has no status rule. */
const STATUSES_BY_TYPE: Partial<Record<EVENT_TYPES_ENUM, string[]>> = {
  [EVENT_TYPES_ENUM.calving]: [
    COW_STATUS_ENUM.pregnant,
    COW_STATUS_ENUM.dry,
    COW_STATUS_ENUM.lateDry,
  ],
  [EVENT_TYPES_ENUM.recheck]: [
    COW_STATUS_ENUM.bred,
    COW_STATUS_ENUM.pregnant,
    COW_STATUS_ENUM.open,
  ],
  [EVENT_TYPES_ENUM.abort]: [COW_STATUS_ENUM.pregnant],
  [EVENT_TYPES_ENUM.suhostoi]: [COW_STATUS_ENUM.pregnant],
  [EVENT_TYPES_ENUM.pozSuhostoi]: [COW_STATUS_ENUM.dry],
};

function isCow(animal: AnimalEventFilterAnimal): boolean {
  return animal.gender === ANIMAL_GENDER_ENUM.cow;
}

/** The animal has reached the minimum insemination age on `date`, as the backend counts it. */
function oldEnough(animal: AnimalEventFilterAnimal, minAgeDays: number, date: Date): boolean {
  const dob = new Date(animal.dob).getTime();
  if (Number.isNaN(dob)) return false;
  return dob <= date.getTime() - minAgeDays * DAY_MS;
}

function allowed(
  animal: AnimalEventFilterAnimal,
  eventType: EVENT_TYPES_ENUM,
  settings: AnimalEventFilterSettings | null | undefined,
  date: Date,
): boolean {
  switch (eventType) {
    case EVENT_TYPES_ENUM.insemenation:
      // without the root organization's settings the minimum age is unknown: not offered
      if (!settings || !Number.isFinite(settings.minInsemenationAgeDays)) return false;
      return (
        isCow(animal) &&
        INSEMINATION_STATUSES.includes(animal.status) &&
        oldEnough(animal, settings.minInsemenationAgeDays, date)
      );
    case EVENT_TYPES_ENUM.calving:
    case EVENT_TYPES_ENUM.recheck:
    case EVENT_TYPES_ENUM.abort:
    case EVENT_TYPES_ENUM.suhostoi:
    case EVENT_TYPES_ENUM.pozSuhostoi:
      return isCow(animal) && (STATUSES_BY_TYPE[eventType] as string[]).includes(animal.status);
    case EVENT_TYPES_ENUM.neosem:
      return isCow(animal) && animal.status !== COW_STATUS_ENUM.dnb;
    case EVENT_TYPES_ENUM.ohota:
      return isCow(animal);
    default:
      // biometry, retagging, movements, treatment: any animal
      return true;
  }
}

/**
 * Animals that may get `eventType` on `date` (today by default). `settings` are the root
 * organization's event settings; without them insemination is not offered.
 */
export function filter<T extends AnimalEventFilterAnimal>(
  animals: T[],
  eventType: EVENT_TYPES_ENUM,
  settings: AnimalEventFilterSettings | null | undefined,
  date: Date = new Date(),
): T[] {
  return animals.filter((animal) => allowed(animal, eventType, settings, date));
}
