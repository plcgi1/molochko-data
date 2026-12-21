import { CATTLE_HEALTH_DEFAULTS } from '../health/const';

export const CDefaultOrgSettings = {
  events: {
    periodInsemenationAfterLastCalving: [40, 60],
    periodForDryAfterInsemenation: [220, 250],
    periodForLateDryAfterInsemenation: [250, 275],
    periodCalvingAfterInsemenation: [275, 310],
    periodGuessCalving: [365, 410],
    minInsemenationAgeDays: 540,
    periodFirstHeatAfterBirth: [300, 450],
    periodInsemenationAfterOhota: [0, 1],
    // days after a heat without an insemination in which the next heat is awaited
    periodNextHeat: [18, 24],
    periodForRecheckAfterInsemenation: [30, 220],
    // days after the end of an HDR period before its PR and CR are shown (ADR-0005)
    reproductionOutcomeDays: 40,
    // days after an open pregnancy check in which a heat is awaited
    periodHeatAfterOpenRecheck: [0, 24],
    periodInseminationAfterOpenRecheck: [18, 24],
    periodAbortAfterPregnantRecheck: [30, 60],
  },
  // youngAgeDays, bands, youngBands, risk and norms of cattle (docs/species-defaults.md section 2.5)
  health: CATTLE_HEALTH_DEFAULTS,
  reports: {
    pagingPeriod: 21, // days
    vwp: {
      heifer: 360, // days
      firstHeifer: 70, // days
      mature: 60, // days
    },
  },
};
