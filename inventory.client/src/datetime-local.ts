const PADDING_DIGIT = '0';

const YEAR_WIDTH = 4;

const PART_WIDTH = 2;

function pad(value: number, width: number): string {
  return String(value).padStart(width, PADDING_DIGIT);
}

export function utcInstantToDateTimeLocalInput(iso: string | null): string | null {
  if (iso === null) {
    return null;
  }

  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  const date = `${pad(parsed.getFullYear(), YEAR_WIDTH)}-${pad(parsed.getMonth() + 1, PART_WIDTH)}-${pad(parsed.getDate(), PART_WIDTH)}`;
  const time = `${pad(parsed.getHours(), PART_WIDTH)}:${pad(parsed.getMinutes(), PART_WIDTH)}`;
  return `${date}T${time}`;
}

export function dateTimeLocalInputToUtcInstant(value: string | null): string | null {
  if (value === null || value.length === 0) {
    return null;
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }

  return parsed.toISOString();
}
