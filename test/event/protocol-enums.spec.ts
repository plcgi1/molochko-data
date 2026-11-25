import { eventEnums } from '../../src';

describe('protocol enums', () => {
  it('has the two statuses of a protocol', () => {
    expect(Object.values(eventEnums.PROTOCOL_STATUS_ENUM)).toEqual(['active', 'disabled']);
  });

  it('keeps the stored administration methods and adds three', () => {
    expect(Object.values(eventEnums.MEDMETHOD_ENUM)).toEqual([
      'subcutaneously',
      'nasally',
      'intramuscularly',
      'intracesternally',
      'orally',
      'intravenously',
      'intrauterine',
      'intravaginally',
      'topically',
      'ophthalmically',
      'procedure',
    ]);
  });
});
