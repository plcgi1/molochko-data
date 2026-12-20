import { ANIMAL_GENDER_ENUM } from '../enums';
import { EVENT_TYPES_ENUM } from './enums';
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
/**
 * Animals that may get `eventType` on `date` (today by default). `settings` are the root
 * organization's event settings; without them insemination is not offered.
 */
export declare function filter<T extends AnimalEventFilterAnimal>(animals: T[], eventType: EVENT_TYPES_ENUM, settings: AnimalEventFilterSettings | null | undefined, date?: Date): T[];
