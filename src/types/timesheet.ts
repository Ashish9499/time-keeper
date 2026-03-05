export interface TimesheetEntry {
  id: string;
  weekNumber: number;
  dateRange: string;
  status: "completed" | "incomplete" | "missing";
  entries: DayEntry[];
}

export interface DayEntry {
  id: string;
  date: string;
  taskDescription: string;
  hours: number;
  projectName: string;
  typeOfWork: string;
}

export interface User {
  email: string;
  name: string;
}

export interface NewEntryFormData {
  projectName: string;
  typeOfWork: string;
  taskDescription: string;
  hours: number;
}
