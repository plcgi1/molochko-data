import {
  EVENT_PLANNABLE_BY_TYPE,
  EVENT_TYPES_ENUM,
  NON_PLANNABLE_EVENT_TYPES,
  PLANNABLE_EVENT_TYPES,
} from '../../src/event';

describe('plannable event types', () => {
  it('classifies every event type', () => {
    Object.values(EVENT_TYPES_ENUM).forEach((type) => {
      expect(typeof EVENT_PLANNABLE_BY_TYPE[type]).toBe('boolean');
    });
  });

  it('partitions the enum into plannable and non-plannable lists', () => {
    const all = [...PLANNABLE_EVENT_TYPES, ...NON_PLANNABLE_EVENT_TYPES].sort();
    expect(all).toEqual([...Object.values(EVENT_TYPES_ENUM)].sort());
    expect(
      PLANNABLE_EVENT_TYPES.filter((type) => NON_PLANNABLE_EVENT_TYPES.includes(type)),
    ).toEqual([]);
  });

  it('refuses calving, abort, neosem, exam and legacy prodazha', () => {
    [
      EVENT_TYPES_ENUM.calving,
      EVENT_TYPES_ENUM.abort,
      EVENT_TYPES_ENUM.neosem,
      EVENT_TYPES_ENUM.exam,
      EVENT_TYPES_ENUM.prodazha,
    ].forEach((type) => expect(EVENT_PLANNABLE_BY_TYPE[type]).toBe(false));
    expect(PLANNABLE_EVENT_TYPES).toHaveLength(Object.values(EVENT_TYPES_ENUM).length - 5);
  });
});
