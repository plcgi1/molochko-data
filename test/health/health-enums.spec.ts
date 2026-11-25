import * as data from '../../src';
import {
  DISEASE_COHORT,
  DISEASE_LOCALIZATION,
  SERVICE_DISEASE_CODES,
  DISEASE_CASE_OUTCOME_ENUM,
} from '../../src/health/enums';
import { DISEASES_ENUM, EVENT_GROUP_BY_TYPE, EVENT_TYPES_ENUM } from '../../src/event/enums';

const byCohort = (cohort: string) =>
  (Object.keys(DISEASE_COHORT) as DISEASES_ENUM[])
    .filter((code) => DISEASE_COHORT[code] === cohort)
    .sort();

describe('health enums', () => {
  it('gives every disease code except temperature exactly one place', () => {
    Object.values(DISEASES_ENUM)
      .filter((code) => code !== DISEASES_ENUM.TEMPERATURE)
      .forEach((code) => {
        expect([code, code in DISEASE_COHORT]).toEqual([
          code,
          !SERVICE_DISEASE_CODES.includes(code),
        ]);
      });
    expect(DISEASES_ENUM.TEMPERATURE in DISEASE_COHORT).toBe(false);
    expect(SERVICE_DISEASE_CODES).not.toContain(DISEASES_ENUM.TEMPERATURE);
  });

  it('splits the diseases by cohort as accepted on 2026-11-24', () => {
    expect(byCohort('adult')).toEqual(
      [
        'mastitis',
        'metritis',
        'paresis',
        'abomasum_displacement',
        'ketosis',
        'atony',
        'metabolic disease',
      ].sort(),
    );
    expect(byCohort('young')).toEqual(['dipepsia', 'navel_disease']);
    expect(byCohort('all')).toEqual(
      ['pneumonia', 'diarrhea', 'lameness', 'injury', 'tympany', 'conjunctevitis', 'other'].sort(),
    );
  });

  it('localizes only mastitis and lameness', () => {
    expect(DISEASE_LOCALIZATION).toEqual({
      mastitis: ['LF', 'RF', 'LR', 'RR'],
      lameness: ['LF', 'RF', 'LH', 'RH'],
    });
  });

  it('has the diagnosis event in the veterinary group', () => {
    expect(EVENT_GROUP_BY_TYPE[EVENT_TYPES_ENUM.diagnosis]).toBe('veterinary');
  });

  it('is exported through the root barrel with the young-stock age default', () => {
    expect(data.healthEnums.DISEASE_CASE_OUTCOME_ENUM).toBe(DISEASE_CASE_OUTCOME_ENUM);
    expect(data.orgConstants.CDefaultOrgSettings.health.youngAgeDays).toBe(180);
  });
});
