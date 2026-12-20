import { filter } from '../../src/event';
import { AnimalEventFilterAnimal } from '../../src/event/animal-event-filter';
import { ANIMAL_GENDER_ENUM, BULL_STATUS_ENUM, COW_STATUS_ENUM } from '../../src/animals/enums';
import { EVENT_TYPES_ENUM } from '../../src/event';

const TODAY = new Date('2026-12-19T00:00:00.000Z');
// root organization settings
const SETTINGS = { minInsemenationAgeDays: 540 };

function cow(status: COW_STATUS_ENUM, dob = '2022-12-12'): AnimalEventFilterAnimal {
  return { status, gender: ANIMAL_GENDER_ENUM.cow, dob: new Date(dob) };
}
const BULL: AnimalEventFilterAnimal = {
  status: BULL_STATUS_ENUM.bull,
  gender: ANIMAL_GENDER_ENUM.bull,
  dob: new Date('2022-12-12'),
};

const LIFECYCLE = [
  EVENT_TYPES_ENUM.ohota,
  EVENT_TYPES_ENUM.insemenation,
  EVENT_TYPES_ENUM.recheck,
  EVENT_TYPES_ENUM.suhostoi,
  EVENT_TYPES_ENUM.pozSuhostoi,
  EVENT_TYPES_ENUM.abort,
  EVENT_TYPES_ENUM.neosem,
  EVENT_TYPES_ENUM.calving,
];

function offered(animal: AnimalEventFilterAnimal, settings: typeof SETTINGS | null = SETTINGS) {
  return LIFECYCLE.filter((type) => filter([animal], type, settings, TODAY).length > 0);
}

describe('animal event filter', () => {
  it('a bull gets no lifecycle event, not even heat', () => {
    expect(offered(BULL)).toEqual([]);
  });

  it('a bull gets biometry and retagging', () => {
    expect(filter([BULL], EVENT_TYPES_ENUM.biometry, SETTINGS, TODAY)).toEqual([BULL]);
    expect(filter([BULL], EVENT_TYPES_ENUM.retagging, SETTINGS, TODAY)).toEqual([BULL]);
  });

  it('a pregnant cow gets heat, recheck, dry-off, abort, neosem and calving, no insemination', () => {
    expect(offered(cow(COW_STATUS_ENUM.pregnant))).toEqual([
      EVENT_TYPES_ENUM.ohota,
      EVENT_TYPES_ENUM.recheck,
      EVENT_TYPES_ENUM.suhostoi,
      EVENT_TYPES_ENUM.abort,
      EVENT_TYPES_ENUM.neosem,
      EVENT_TYPES_ENUM.calving,
    ]);
  });

  it('an open cow gets insemination and recheck', () => {
    const types = offered(cow(COW_STATUS_ENUM.open));
    expect(types).toContain(EVENT_TYPES_ENUM.insemenation);
    expect(types).toContain(EVENT_TYPES_ENUM.recheck);
    expect(types).not.toContain(EVENT_TYPES_ENUM.calving);
  });

  it('a cow in heat, a fresh cow, a bred cow and a heifer may be inseminated', () => {
    [COW_STATUS_ENUM.estrous, COW_STATUS_ENUM.fresh, COW_STATUS_ENUM.bred, COW_STATUS_ENUM.heifer]
      .map((status) => cow(status))
      .forEach((animal) => expect(offered(animal)).toContain(EVENT_TYPES_ENUM.insemenation));
  });

  it('a culled cow gets neither insemination, neosem nor recheck', () => {
    const types = offered(cow(COW_STATUS_ENUM.dnb));
    expect(types).toEqual([EVENT_TYPES_ENUM.ohota]);
  });

  it('a dry cow gets late dry and calving, no dry-off', () => {
    const types = offered(cow(COW_STATUS_ENUM.dry));
    expect(types).toContain(EVENT_TYPES_ENUM.pozSuhostoi);
    expect(types).toContain(EVENT_TYPES_ENUM.calving);
    expect(types).not.toContain(EVENT_TYPES_ENUM.suhostoi);
    expect(types).not.toContain(EVENT_TYPES_ENUM.insemenation);
  });

  it('a cow in late dry gets calving, no late dry and no insemination', () => {
    const types = offered(cow(COW_STATUS_ENUM.lateDry));
    expect(types).toContain(EVENT_TYPES_ENUM.calving);
    expect(types).not.toContain(EVENT_TYPES_ENUM.pozSuhostoi);
    expect(types).not.toContain(EVENT_TYPES_ENUM.insemenation);
  });

  it('a 14-month-old heifer is not inseminated with a minimum age of 540 days', () => {
    const heifer = cow(COW_STATUS_ENUM.heifer, '2025-10-19');
    expect(offered(heifer)).not.toContain(EVENT_TYPES_ENUM.insemenation);
  });

  it('a heifer exactly at the minimum age may be inseminated', () => {
    const heifer = cow(COW_STATUS_ENUM.heifer, '2025-06-27');
    expect(offered(heifer)).toContain(EVENT_TYPES_ENUM.insemenation);
  });

  it('neosem is offered at any age', () => {
    const heifer = cow(COW_STATUS_ENUM.open, '2026-02-22');
    expect(offered(heifer)).toContain(EVENT_TYPES_ENUM.neosem);
  });

  it('without the root organization settings insemination is not offered', () => {
    const types = offered(cow(COW_STATUS_ENUM.open), null);
    expect(types).not.toContain(EVENT_TYPES_ENUM.insemenation);
    expect(types).toContain(EVENT_TYPES_ENUM.recheck);
  });

  it('keeps the animals that pass and drops the others', () => {
    const open = cow(COW_STATUS_ENUM.open);
    const pregnant = cow(COW_STATUS_ENUM.pregnant);
    expect(filter([open, pregnant, BULL], EVENT_TYPES_ENUM.insemenation, SETTINGS, TODAY)).toEqual([
      open,
    ]);
  });
});
