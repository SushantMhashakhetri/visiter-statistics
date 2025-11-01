export interface HourData {
  hour: string;
  visitorCounts: number;
}

export interface DayData {
  dayOfWeek: string;
  visistorCounts: number;
  hours: HourData[];
}
