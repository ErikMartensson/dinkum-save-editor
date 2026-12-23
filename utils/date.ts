/**
 * Converts between Dinkum's calendar and a single running day number.
 *
 * Matches RealWorldTimeLight.nextDay() in the game: 7 days per week, 4 weeks
 * per season and 4 seasons per year, all counted from 1. Day number 1 is the
 * first day of year 1.
 */
import type { DateData } from "./types.ts";

const DAYS_PER_WEEK = 7;
const DAYS_PER_SEASON = DAYS_PER_WEEK * 4;
const DAYS_PER_YEAR = DAYS_PER_SEASON * 4;

const DAY_NAMES = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];
const SEASON_NAMES = ["Summer", "Autumn", "Winter", "Spring"];

type CalendarDate = Pick<DateData, "day" | "week" | "month" | "year">;

export function toDayNumber({ day, week, month, year }: CalendarDate): number {
  return (
    (year - 1) * DAYS_PER_YEAR +
    (month - 1) * DAYS_PER_SEASON +
    (week - 1) * DAYS_PER_WEEK +
    day
  );
}

export function fromDayNumber(dayNumber: number): CalendarDate {
  const elapsed = dayNumber - 1;
  return {
    day: (elapsed % DAYS_PER_WEEK) + 1,
    week: Math.floor((elapsed % DAYS_PER_SEASON) / DAYS_PER_WEEK) + 1,
    month: Math.floor((elapsed % DAYS_PER_YEAR) / DAYS_PER_SEASON) + 1,
    year: Math.floor(elapsed / DAYS_PER_YEAR) + 1,
  };
}

export function isDayNumber(value: number): boolean {
  return Number.isSafeInteger(value) && value >= 1;
}

/** e.g. "Monday, Summer 22, Year 2", numbered like the in-game HUD. */
export function describeDayNumber(dayNumber: number): string {
  const { day, week, month, year } = fromDayNumber(dayNumber);
  const dateInSeason = (week - 1) * DAYS_PER_WEEK + day;
  return `${DAY_NAMES[day - 1]}, ${SEASON_NAMES[month - 1]} ${dateInSeason}, Year ${year}`;
}
