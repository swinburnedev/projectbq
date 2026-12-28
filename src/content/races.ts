import type { Race } from "./types";

export const races: Race[] = [
  { name: "London Marathon", date: "2009-04-26", km: 42.2, major: "London", result: "3:12:19" },
  { name: "New York City Marathon", date: "2011-11-06", km: 42.2, major: "New York", result: "3:45:58" },
  { name: "London Marathon", date: "2013-04-21", km: 42.2, major: "London", result: "3:41:23" },
  { name: "Berlin Marathon", date: "2014-09-28", km: 42.2, major: "Berlin", result: "3:32:04" },
  { name: "Chicago Marathon", date: "2019-10-13", km: 42.2, major: "Chicago", result: "3:38:11" },
  { name: "Worcester Marathon", date: "2024-05-19", km: 42.2, result: "3:48:07" },
  { name: "Leicestershire Half", date: "2026-02-22", km: 21.1, result: "1:31:50" },
  { name: "Paris Marathon", date: "2026-04-12", km: 42.2, result: "3:34:29" },
  { name: "5 km time trial", date: "2026-05-21", km: 5, result: "19:44" },
  {
    name: "Cambridge Half",
    date: "2027-03-14",
    km: 21.1,
    aim: "A fitness check five weeks before Manchester",
  },
  {
    name: "Manchester Marathon",
    date: "2027-04-18",
    km: 42.2,
    target: "3:30:00",
    aim: "Goal 3:30, with 3:25 as the stretch",
  },
  {
    name: "5 Valleys Ultra",
    date: "2027-09-25",
    km: 58.1,
    aim: "A point-to-point trail ultra with about 2,300 m of climbing",
  },
  {
    name: "Valencia Marathon",
    date: "2027-12-05",
    km: 42.2,
    ballot: true,
    aim: "Only if the ballot comes through",
  },
];
