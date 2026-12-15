/* =====================================================================
   HOLIDAY PAGE SETTINGS — EDIT DATES AND MESSAGES HERE
   ---------------------------------------------------------------------
   • Dates use the format "YYYY-MM-DD" and are interpreted in Pacific Time.
   • Times use 24-hour "HH:MM" format (e.g. "18:30" = 6:30 PM).
   • Event "type" controls the color on the timeline and calendar:
       school, notice, break, christmas, newyear, resume,
       academic, quarter, noschool
   • Testing tip: add ?now=2026-12-25T00:00:05 to the page address to
     preview the page as if it were that Pacific date and time.
   ===================================================================== */

window.HOLIDAY_CONFIG = {
  timeZone: "America/Los_Angeles",

  /* ---------- Live countdown cards ---------- */
  countdowns: [
    {
      id: "break",
      title: "Christmas Break",
      date: "2026-12-21",
      time: "00:00",
      icon: "❄️",
      celebration: "Christmas Break is here! Rest, relax, and enjoy your family."
    },
    {
      id: "christmas",
      title: "Christmas Day",
      date: "2026-12-25",
      time: "00:00",
      icon: "⭐",
      celebration: "Merry Christmas! Celebrate the birth of Jesus Christ, our Savior."
    },
    {
      id: "newyear",
      title: "New Year's Day",
      date: "2027-01-01",
      time: "00:00",
      icon: "🎆",
      celebration: "Happy New Year 2027! May God bless your year ahead."
    },
    {
      id: "school",
      title: "Back to School",
      date: "2027-01-04",
      time: "00:00",
      icon: "🏫",
      celebration: "Welcome back! We hope you had a wonderful, restful break."
    }
  ],

  /* ---------- Christmas vacation range (shaded on the calendar) ---------- */
  vacation: {
    start: "2026-12-21",
    end: "2027-01-01",
    label: "Christmas Vacation",
    details: "No school. Enjoy your Christmas break with family!"
  },

  /* ---------- Months shown in the calendar ---------- */
  calendarMonths: [
    { year: 2026, month: 12 },
    { year: 2027, month: 1 }
  ],

  /* ---------- School events (timeline + calendar) ----------
     start / end : first and last day (end is optional)
     weekdaysOnly: for multi-day events, mark only Monday–Friday on the calendar
     exclude     : dates to skip on the calendar
     pending     : shows a "Pending confirmation" tag                         */
  events: [
    {
      start: "2026-12-14", end: "2026-12-17",
      title: "Polar Pals Holiday Shopping",
      details: "Students can shop for holiday gifts for family and friends.",
      type: "school", icon: "🛍️"
    },
    {
      start: "2026-12-16",
      title: "Ugly Sweater Contest – $2",
      details: "Wear your most festive ugly sweater. $2 to participate.",
      type: "school", icon: "🧶"
    },
    {
      start: "2026-12-17",
      title: "Grades 4–8 Christmas Concert – 6:30 PM",
      details: "Students arrive at 6:00 PM. Concert starts at 6:30 PM.",
      type: "school", icon: "🎶", pending: true
    },
    {
      start: "2026-12-18",
      title: "Christmas Spirit Day",
      details: "School-appropriate Christmas clothing and pajamas are permitted.",
      type: "school", icon: "🎄"
    },
    {
      start: "2026-12-18",
      title: "Classroom Christmas Parties",
      details: "Check classroom newsletters for party details.",
      type: "school", icon: "🎉"
    },
    {
      start: "2026-12-18",
      title: "No Pizza Lunch",
      details: "Check classroom newsletters for Christmas party food arrangements.",
      type: "notice", icon: "🍕"
    },
    {
      start: "2026-12-18",
      title: "Last School Day Before Christmas Break",
      details: "Remember to check Lost and Found in the school foyer.",
      type: "school", icon: "🔔"
    },
    {
      start: "2026-12-21",
      title: "Christmas Break Begins",
      details: "Christmas vacation runs December 21 through January 1.",
      type: "break", icon: "❄️"
    },
    {
      start: "2026-12-25",
      title: "Christmas Day",
      details: "Celebrating the birth of Jesus Christ. Merry Christmas!",
      type: "christmas", icon: "⭐"
    },
    {
      start: "2026-12-31",
      title: "New Year's Eve",
      details: "Say goodbye to 2026 with gratitude.",
      type: "newyear", icon: "🎆"
    },
    {
      start: "2027-01-01",
      title: "Happy New Year",
      details: "Welcome 2027! God bless you and your family.",
      type: "newyear", icon: "🎊"
    },
    {
      start: "2027-01-04",
      title: "Classes Resume",
      details: "Welcome back to school!",
      type: "resume", icon: "🏫"
    },
    {
      start: "2027-01-11", end: "2027-01-29",
      title: "MAP Growth Assessments",
      details: "Get plenty of rest and eat a good breakfast on testing days.",
      type: "academic", icon: "📝",
      weekdaysOnly: true, exclude: ["2027-01-18"]
    },
    {
      start: "2027-01-15",
      title: "End of Second Quarter",
      details: "The second quarter ends today.",
      type: "quarter", icon: "📘"
    },
    {
      start: "2027-01-18",
      title: "MLK Day – No School",
      details: "Martin Luther King Jr. Day. No school.",
      type: "noschool", icon: "🕊️"
    }
  ]
};
