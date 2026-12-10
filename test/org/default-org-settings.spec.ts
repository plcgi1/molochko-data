import * as data from '../../src';
import { CDefaultOrgSettings } from '../../src/org/const';

describe('default org settings', () => {
  it('waits 40 days for the outcome of an insemination (ADR-0005)', () => {
    expect(CDefaultOrgSettings.events.reproductionOutcomeDays).toBe(40);
  });

  it('is exported through the org barrel', () => {
    expect(data.orgConstants.CDefaultOrgSettings).toBe(CDefaultOrgSettings);
  });
});
