"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.filter = void 0;
const enums_1 = require("../enums");
const enums_2 = require("../animals/enums");
const enums_3 = require("./enums");
const DAY_MS = 24 * 60 * 60 * 1000;
const INSEMINATION_STATUSES = [
    enums_2.COW_STATUS_ENUM.heifer,
    enums_2.COW_STATUS_ENUM.bred,
    enums_2.COW_STATUS_ENUM.open,
    enums_2.COW_STATUS_ENUM.fresh,
    enums_2.COW_STATUS_ENUM.estrous,
];
/** Statuses a cow must have for each lifecycle event; a missing type has no status rule. */
const STATUSES_BY_TYPE = {
    [enums_3.EVENT_TYPES_ENUM.calving]: [
        enums_2.COW_STATUS_ENUM.pregnant,
        enums_2.COW_STATUS_ENUM.dry,
        enums_2.COW_STATUS_ENUM.lateDry,
    ],
    [enums_3.EVENT_TYPES_ENUM.recheck]: [
        enums_2.COW_STATUS_ENUM.bred,
        enums_2.COW_STATUS_ENUM.pregnant,
        enums_2.COW_STATUS_ENUM.open,
    ],
    [enums_3.EVENT_TYPES_ENUM.abort]: [enums_2.COW_STATUS_ENUM.pregnant],
    [enums_3.EVENT_TYPES_ENUM.suhostoi]: [enums_2.COW_STATUS_ENUM.pregnant],
    [enums_3.EVENT_TYPES_ENUM.pozSuhostoi]: [enums_2.COW_STATUS_ENUM.dry],
};
function isCow(animal) {
    return animal.gender === enums_1.ANIMAL_GENDER_ENUM.cow;
}
/** The animal has reached the minimum insemination age on `date`, as the backend counts it. */
function oldEnough(animal, minAgeDays, date) {
    const dob = new Date(animal.dob).getTime();
    if (Number.isNaN(dob))
        return false;
    return dob <= date.getTime() - minAgeDays * DAY_MS;
}
function allowed(animal, eventType, settings, date) {
    switch (eventType) {
        case enums_3.EVENT_TYPES_ENUM.insemenation:
            // without the root organization's settings the minimum age is unknown: not offered
            if (!settings || !Number.isFinite(settings.minInsemenationAgeDays))
                return false;
            return (isCow(animal) &&
                INSEMINATION_STATUSES.includes(animal.status) &&
                oldEnough(animal, settings.minInsemenationAgeDays, date));
        case enums_3.EVENT_TYPES_ENUM.calving:
        case enums_3.EVENT_TYPES_ENUM.recheck:
        case enums_3.EVENT_TYPES_ENUM.abort:
        case enums_3.EVENT_TYPES_ENUM.suhostoi:
        case enums_3.EVENT_TYPES_ENUM.pozSuhostoi:
            return isCow(animal) && STATUSES_BY_TYPE[eventType].includes(animal.status);
        case enums_3.EVENT_TYPES_ENUM.neosem:
            return isCow(animal) && animal.status !== enums_2.COW_STATUS_ENUM.dnb;
        case enums_3.EVENT_TYPES_ENUM.ohota:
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
function filter(animals, eventType, settings, date = new Date()) {
    return animals.filter((animal) => allowed(animal, eventType, settings, date));
}
exports.filter = filter;
