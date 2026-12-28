import {
  newHour,
  newMinuteOrSecond,
  newSingleDigit,
  newText,
  newTwoDigitDay,
  newTwoDigitMonth,
  newYear,
  randomIntBetween,
} from '@crgolden/modules/testing';
import { dateTimeLocalInputToUtcInstant, utcInstantToDateTimeLocalInput } from './datetime-local';
import { DateMonthIndexes, MILLISECONDS_PER_MINUTE } from './testing/ecmascript-date-constants';

const NO_DISPLACEMENT = 0;

function newTwoDigitWallClock(): string {
  return `${newYear()}-${newTwoDigitMonth()}-${newTwoDigitDay()}T${newHour()}:${newMinuteOrSecond()}`;
}

function newSingleDigitWallClock(): string {
  return `${newYear()}-0${newSingleDigit()}-0${newSingleDigit()}T0${newSingleDigit()}:0${newSingleDigit()}`;
}

function newMinuteAlignedInstant(firstMonth: number, lastMonthExclusive: number): string {
  return new Date(
    newYear(),
    randomIntBetween(firstMonth, lastMonthExclusive),
    newTwoDigitDay(),
    newHour(),
    newMinuteOrSecond(),
  ).toISOString();
}

function renderedOrFail(instant: string): string {
  const rendered = utcInstantToDateTimeLocalInput(instant);
  if (rendered === null) {
    throw new Error('The conversion returned null, so there is no rendered value to compare.');
  }
  return rendered;
}

describe('utcInstantToDateTimeLocalInput', () => {
  it('renders the instant as the wall clock the viewer would read on their own machine', () => {
    const wallClock = newTwoDigitWallClock();
    const instant = new Date(wallClock).toISOString();

    expect(utcInstantToDateTimeLocalInput(instant)).toBe(wallClock);
  });

  it('displaces the wall clock from the instant by exactly the zone offset', () => {
    const instant = newMinuteAlignedInstant(DateMonthIndexes.january, DateMonthIndexes.pastDecember);
    const rendered = renderedOrFail(instant);

    const shiftMinutes = (new Date(`${rendered}Z`).getTime() - new Date(instant).getTime()) / MILLISECONDS_PER_MINUTE;
    const zoneOffsetMinutes = new Date(instant).getTimezoneOffset();

    expect(shiftMinutes + zoneOffsetMinutes).toBe(NO_DISPLACEMENT);
  });

  it('pads every component to the width datetime-local requires', () => {
    const wallClock = newSingleDigitWallClock();

    const rendered = utcInstantToDateTimeLocalInput(new Date(wallClock).toISOString());

    expect(rendered).toBe(wallClock);
  });

  it('returns null for a null instant', () => {
    expect(utcInstantToDateTimeLocalInput(null)).toBeNull();
  });

  it('returns null rather than "Invalid Date" for an unparseable instant', () => {
    expect(utcInstantToDateTimeLocalInput(newText())).toBeNull();
  });
});

describe('dateTimeLocalInputToUtcInstant', () => {
  it('reads the control value as local time, not as UTC', () => {
    const wallClock = newTwoDigitWallClock();

    expect(dateTimeLocalInputToUtcInstant(wallClock)).toBe(new Date(wallClock).toISOString());
  });

  it('returns null for null and for the empty value an untouched control holds', () => {
    expect(dateTimeLocalInputToUtcInstant(null)).toBeNull();
    expect(dateTimeLocalInputToUtcInstant(document.createElement('input').value)).toBeNull();
  });

  it('returns null rather than "Invalid Date" for an unparseable value', () => {
    expect(dateTimeLocalInputToUtcInstant(newText())).toBeNull();
  });
});

describe('the datetime-local round trip', () => {
  it('returns the original instant, so an untouched date cannot drift on save', () => {
    const instant = newMinuteAlignedInstant(DateMonthIndexes.july, DateMonthIndexes.pastDecember);

    const rendered = utcInstantToDateTimeLocalInput(instant);
    expect(dateTimeLocalInputToUtcInstant(rendered)).toBe(instant);
  });

  it('holds for an instant on the other side of the year, so it is not a DST accident', () => {
    const instant = newMinuteAlignedInstant(DateMonthIndexes.january, DateMonthIndexes.july);

    const rendered = utcInstantToDateTimeLocalInput(instant);
    expect(dateTimeLocalInputToUtcInstant(rendered)).toBe(instant);
  });
});
