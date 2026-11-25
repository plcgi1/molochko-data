import * as data from '../../src';
import { SPECIES_ENUM } from '../../src/org/enums';

describe('species enum', () => {
  it('lists cattle, goat and sheep with values equal to keys', () => {
    expect(Object.entries(SPECIES_ENUM)).toEqual([
      ['cattle', 'cattle'],
      ['goat', 'goat'],
      ['sheep', 'sheep'],
    ]);
  });

  it('is exported through the org barrel', () => {
    expect(data.orgEnums.SPECIES_ENUM).toBe(SPECIES_ENUM);
  });
});
