/* BRS Study Hub — timetable data.
   Updated by the curator (via Cursor): goals once, then weekly schedules.
   Do not edit from the browser — the page only reads this file. */
window.BRS_TIMETABLE = {
  meta: {
    deadline: "2027-01-02",
    timezone: "Europe/London",
    updated: "2026-12-07",
    status: "awaiting-topics"
  },

  /* Hard scheduling rules used when generating each week. */
  assumptions: {
    weekdayStudyAfter: "20:00",
    weekendStudyAfter: "12:00",
    weekdayDefaultBlocks: [
      { start: "20:00", end: "22:00" }
    ],
    weekendDefaultBlocks: [
      { start: "12:00", end: "15:00" },
      { start: "16:00", end: "18:30" }
    ],
    notes:
      "Weekday study is evening-first (after 8pm). Weekend study starts after midday. School lectures always win the slot — study fills around them."
  },

  /* Topics to finish by the deadline. Populated once you send the list. */
  goals: [],

  /*
    Weekly plans. One object per week (Monday start).
    schoolLectures: what happens in school that week (you supply).
    studyBlocks: generated study sessions around those lectures.
  */
  weeks: []
};
