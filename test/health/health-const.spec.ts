import * as data from '../../src';
import {
  CATTLE_HEALTH_DEFAULTS,
  DISEASE_BASE,
  DISEASE_BASE_ENUM,
  HEALTH_RISK_GROUP_ENUM,
  diseaseBase,
} from '../../src/health/const';
import { ANIMAL_COHORT_ENUM } from '../../src/health/enums';
import { CDefaultOrgSettings } from '../../src/org/const';
import { DISEASES_ENUM } from '../../src/event/enums';

describe('health constants', () => {
  it('counts four adult diseases per calving and every other adult disease per herd', () => {
    const calving = Object.values(DISEASES_ENUM).filter(
      (code) => DISEASE_BASE.adult[code] === DISEASE_BASE_ENUM.calving,
    );
    expect(calving.sort()).toEqual(
      [
        DISEASES_ENUM.ABOMASUM_DISPLACEMENT,
        DISEASES_ENUM.KETOSIS,
        DISEASES_ENUM.METRITIS,
        DISEASES_ENUM.PARESIS,
      ].sort(),
    );
    expect(DISEASE_BASE.adult[DISEASES_ENUM.MASTITIS]).toBe(DISEASE_BASE_ENUM.herd);
    expect(DISEASE_BASE.adult[DISEASES_ENUM.PNEUMONIA]).toBe(DISEASE_BASE_ENUM.herd);
  });

  it('counts every young stock disease per birth', () => {
    Object.values(DISEASES_ENUM).forEach((code) => {
      expect(diseaseBase(code, ANIMAL_COHORT_ENUM.young)).toBe(DISEASE_BASE_ENUM.birth);
    });
    expect(DISEASE_BASE.young[DISEASES_ENUM.METRITIS]).toBe(DISEASE_BASE_ENUM.birth);
  });

  it('holds the cattle defaults of docs/species-defaults.md section 2.5', () => {
    expect(CDefaultOrgSettings.health).toBe(CATTLE_HEALTH_DEFAULTS);
    expect(CATTLE_HEALTH_DEFAULTS.youngAgeDays).toBe(180);
    expect(CATTLE_HEALTH_DEFAULTS.bands).toEqual([7, 21, 60, 150, 305]);
    expect(CATTLE_HEALTH_DEFAULTS.youngBands).toEqual([7, 14, 30, 60, 90]);
    expect(CATTLE_HEALTH_DEFAULTS.risk).toEqual({
      metritis: { window: 21 },
      ketosis: { window: 21 },
      paresis: { window: 3 },
      abomasum_displacement: { window: 30 },
      mastitis: { who: HEALTH_RISK_GROUP_ENUM.adult },
      lameness: { who: HEALTH_RISK_GROUP_ENUM.females, months: 12 },
      pneumonia: { who: HEALTH_RISK_GROUP_ENUM.adult, window: 60 },
      diarrhea: { window: 60 },
      navel_disease: { window: 14 },
    });
  });

  it('sets only the full published norm pairs, alarm above target', () => {
    expect(CATTLE_HEALTH_DEFAULTS.norms).toEqual({
      adult: {
        abomasum_displacement: { target: 3, alarm: 6 },
        paresis: { target: 2, alarm: 5 },
        ketosis: { target: 3, alarm: 8 },
      },
      young: {},
    });
    Object.values(CATTLE_HEALTH_DEFAULTS.norms).forEach((byDisease) =>
      Object.values(byDisease || {}).forEach((norm) =>
        expect(norm!.alarm).toBeGreaterThan(norm!.target),
      ),
    );
  });

  it('is exported from the main entry', () => {
    expect(data.healthConstants.DISEASE_BASE_ENUM.herd).toBe('herd');
    expect(data.healthConstants.CATTLE_HEALTH_DEFAULTS).toBe(CATTLE_HEALTH_DEFAULTS);
  });
});
