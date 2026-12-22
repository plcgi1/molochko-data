import {
  EVENT_GROUP_BY_TYPE,
  EVENT_GROUPS,
  EVENT_TYPES_ENUM,
  EXAM_NEXT_DATE_MAX_DAYS,
  EXAM_REASON_ENUM,
  EXAM_RESULTS_BY_REASON,
  EXAM_RESULTS_WITH_COMMENT,
  EXAM_RESULTS_WITHOUT_NEXT_DATE,
  EXAM_RESULT_ENUM,
} from '../../src/event';

describe('exam enums', () => {
  it('is a veterinary event', () => {
    expect(EVENT_TYPES_ENUM.exam).toBe('exam');
    expect(EVENT_GROUP_BY_TYPE[EVENT_TYPES_ENUM.exam]).toBe(EVENT_GROUPS.veterinary);
  });

  it('has the reasons noHeat and other', () => {
    expect(Object.values(EXAM_REASON_ENUM)).toEqual(['noHeat', 'other']);
  });

  it('offers the no-heat results in the order of the form', () => {
    expect(EXAM_RESULTS_BY_REASON[EXAM_REASON_ENUM.noHeat]).toEqual([
      'normal',
      'noCycle',
      'cyst',
      'inHeat',
      'pregnant',
      'disease',
      'other',
    ]);
  });

  it('offers only normal and problem for the reason other', () => {
    expect(EXAM_RESULTS_BY_REASON[EXAM_REASON_ENUM.other]).toEqual(['normal', 'problem']);
  });

  it('uses every result in some reason', () => {
    const used = Object.values(EXAM_RESULTS_BY_REASON).flat();
    Object.values(EXAM_RESULT_ENUM).forEach((result) => expect(used).toContain(result));
  });

  it('asks a comment for other and problem, and no date for inHeat and pregnant', () => {
    expect(EXAM_RESULTS_WITH_COMMENT).toEqual(['other', 'problem']);
    expect(EXAM_RESULTS_WITHOUT_NEXT_DATE).toEqual(['inHeat', 'pregnant']);
    expect(EXAM_NEXT_DATE_MAX_DAYS).toBe(180);
  });
});
