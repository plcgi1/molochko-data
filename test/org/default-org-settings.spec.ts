import * as data from '../../src';
import { CDefaultOrgSettings } from '../../src/org/const';

describe('default org settings', () => {
  it('waits 40 days for the outcome of an insemination (ADR-0005)', () => {
    expect(CDefaultOrgSettings.events.reproductionOutcomeDays).toBe(40);
  });

  it('waits for a heat up to 24 days after an open pregnancy check', () => {
    expect(CDefaultOrgSettings.events.periodHeatAfterOpenRecheck).toEqual([0, 24]);
  });

  it('is exported through the org barrel', () => {
    expect(data.orgConstants.CDefaultOrgSettings).toBe(CDefaultOrgSettings);
  });
});
