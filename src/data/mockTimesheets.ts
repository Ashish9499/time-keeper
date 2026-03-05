import type { TimesheetEntry } from "@/types/timesheet";

export const mockTimesheets: TimesheetEntry[] = [
  {
    id: "1",
    weekNumber: 1,
    dateRange: "1 - 5 January, 2024",
    status: "completed",
    entries: [
      { id: "1a", date: "Jan 1", taskDescription: "Homepage Development", hours: 4, projectName: "Project Alpha", typeOfWork: "Development" },
      { id: "1b", date: "Jan 2", taskDescription: "Homepage Development", hours: 4, projectName: "Project Alpha", typeOfWork: "Development" },
    ],
  },
  {
    id: "2",
    weekNumber: 2,
    dateRange: "8 - 12 January, 2024",
    status: "completed",
    entries: [
      { id: "2a", date: "Jan 8", taskDescription: "API Integration", hours: 8, projectName: "Project Beta", typeOfWork: "Development" },
    ],
  },
  {
    id: "3",
    weekNumber: 3,
    dateRange: "15 - 19 January, 2024",
    status: "incomplete",
    entries: [
      { id: "3a", date: "Jan 15", taskDescription: "Bug Fixes", hours: 4, projectName: "Project Alpha", typeOfWork: "Bug fixes" },
    ],
  },
  {
    id: "4",
    weekNumber: 4,
    dateRange: "22 - 26 January, 2024",
    status: "completed",
    entries: [
      { id: "4a", date: "Jan 22", taskDescription: "Homepage Development", hours: 4, projectName: "Project Alpha", typeOfWork: "Development" },
    ],
  },
  {
    id: "5",
    weekNumber: 5,
    dateRange: "28 January - 1 February, 2024",
    status: "missing",
    entries: [],
  },
];
