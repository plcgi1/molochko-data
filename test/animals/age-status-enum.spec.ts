import * as data from '../../src';
import { AGE_STATUS_ENUM } from '../../src/animals/enums';

describe('AGE_STATUS_ENUM', () => {
  it('lists the five stages of life in their order', () => {
    expect(Object.values(AGE_STATUS_ENUM)).toEqual([
      'young',
      'maiden',
      'pregnantMaiden',
      'primiparous',
      'multiparous',
    ]);
  });

  it('is exported through the animal enums of the package', () => {
    expect(data.animalEnums.AGE_STATUS_ENUM).toBe(AGE_STATUS_ENUM);
  });
});
