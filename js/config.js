/**
 * Northwest Christian School — Holiday 2026–2027
 * Edit this file to update dates, messages, events, and settings.
 *
 * Concert date: change concert.date below. The calendar and concert
 * card both read from this one value.
 */
window.NCS_HOLIDAY = {
  schoolName: "Northwest Christian School",
  schoolUrl: "https://nwchristianschool.org/",
  pageTitle: "Christmas & New Year 2026–2027",
  timeZone: "America/Los_Angeles",

  animations: {
    enabledByDefault: true,
    snowCount: 56,
    storageKey: "ncs-holiday-animations"
  },

  hero: {
    kicker: "Northwest Christian School",
    title: "Merry Christmas & Happy New Year 2027!",
    paragraphs: [
      "As we finish our final school week of 2026, we wish everyone a blessed Christmas filled with faith, love, joy, and peace.",
      "May your Christmas be filled with wonderful memories, laughter, and meaningful time with family and friends as we celebrate the birth of Jesus Christ.",
      "Wishing everyone a blessed and happy New Year!"
    ]
  },

  countdowns: [
    {
      id: "break",
      title: "Christmas Break",
      date: "2026-12-21",
      theme: "evergreen",
      icon: "wreath",
      completeMessage: "Christmas break has begun. Rest well and enjoy this special season with your family."
    },
    {
      id: "christmas",
      title: "Christmas Day",
      date: "2026-12-25",
      theme: "crimson",
      icon: "ornament",
      completeMessage: "Merry Christmas! Glory to God in the highest, and on earth peace, good will toward men."
    },
    {
      id: "newyear",
      title: "New Year's Day",
      date: "2027-01-01",
      theme: "navy",
      icon: "star",
      completeMessage: "Happy New Year 2027! May this year be filled with faith, learning, and joy."
    },
    {
      id: "school",
      title: "Back to School",
      date: "2027-01-04",
      theme: "gold",
      icon: "bell",
      completeMessage: "Welcome back! Classes have resumed. We are glad you are here."
    }
  ],

  vocabulary: {
    heading: "No Vocabulary – Time for R&R!",
    messages: [
      "There will be no vocabulary assignments for the remainder of 2026.",
      "You have worked hard throughout the school year, and now it is time to enjoy a well-deserved break.",
      "Relax, recharge, spend time with your family, and enjoy the Christmas season.",
      "We will return to vocabulary in 2027!"
    ]
  },

  /**
   * Christmas concert details.
   * Change `date` here if the school newsletter lists a different concert night.
   * The calendar event with id "concert" uses this date automatically.
   */
  concert: {
    grades: "4th through 8th",
    date: "2026-12-17",
    pendingConfirmation: true,
    pendingNote: "Date pending confirmation. Please check the latest school newsletter.",
    arrival: "6:00 PM",
    start: "6:30 PM",
    dress: [
      {
        group: "Select Band and Orchestra",
        detail: "All-black clothing, including shoes."
      },
      {
        group: "Other students",
        detail: "White tops, black bottoms, and black shoes."
      },
      {
        group: "Dresses and skirts",
        detail: "Must be below the knee."
      }
    ]
  },

  calendar: {
    months: [
      { year: 2026, month: 12, label: "December 2026" },
      { year: 2027, month: 1, label: "January 2027" }
    ],
    break: { start: "2026-12-21", end: "2027-01-01" },
    highlights: {
      christmas: "2026-12-25",
      newYear: "2027-01-01",
      backToSchool: "2027-01-04"
    }
  },

  events: [
    {
      id: "polar-pals",
      title: "Polar Pals Holiday Shopping",
      start: "2026-12-14",
      end: "2026-12-17"
    },
    {
      id: "ugly-sweater",
      title: "Ugly Sweater Contest",
      start: "2026-12-16",
      note: "$2 participation"
    },
    {
      id: "concert",
      title: "Grades 4–8 Christmas Concert",
      useConcertDate: true,
      time: "6:30 PM",
      note: "Student arrival at 6:00 PM. Date pending confirmation."
    },
    {
      id: "spirit-day",
      title: "Christmas Spirit Day",
      start: "2026-12-18"
    },
    {
      id: "class-parties",
      title: "Classroom Christmas Parties",
      start: "2026-12-18"
    },
    {
      id: "no-pizza",
      title: "No Pizza Lunch",
      start: "2026-12-18"
    },
    {
      id: "last-day",
      title: "Last School Day Before Christmas Break",
      start: "2026-12-18"
    },
    {
      id: "break-begins",
      title: "Christmas Break Begins",
      start: "2026-12-21"
    },
    {
      id: "christmas-day",
      title: "Christmas Day",
      start: "2026-12-25"
    },
    {
      id: "nye",
      title: "New Year's Eve",
      start: "2026-12-31"
    },
    {
      id: "new-years-day",
      title: "New Year's Day",
      start: "2027-01-01"
    },
    {
      id: "classes-resume",
      title: "Classes Resume",
      start: "2027-01-04"
    },
    {
      id: "map",
      title: "K–8 MAP Growth Assessments",
      start: "2027-01-11",
      end: "2027-01-29"
    },
    {
      id: "quarter-2",
      title: "End of Second Quarter",
      start: "2027-01-15"
    },
    {
      id: "mlk",
      title: "MLK Day – No School",
      start: "2027-01-18"
    }
  ],

  reminders: [
    {
      id: "spirit",
      title: "Christmas Spirit Day",
      dateLabel: "Friday, December 18",
      body: "Students may wear school-appropriate Christmas clothing, including pajamas."
    },
    {
      id: "pizza",
      title: "No Pizza Lunch",
      dateLabel: "Friday, December 18",
      body: "Check classroom newsletters for Christmas party food arrangements."
    },
    {
      id: "lost-found",
      title: "Lost and Found",
      dateLabel: "Before Christmas break",
      body: "Check the school foyer before Christmas break. Remaining items will be donated during the break."
    },
    {
      id: "vacation",
      title: "Christmas Vacation",
      dateLabel: "December 21, 2026, through January 1, 2027",
      body: "No school during Christmas vacation. Enjoy a restful break with family and friends."
    },
    {
      id: "return",
      title: "Back to School",
      dateLabel: "Monday, January 4, 2027",
      body: "Classes resume on Monday, January 4, 2027. We look forward to seeing everyone in the new year."
    }
  ],

  verse: {
    text: "For unto you is born this day in the city of David a Saviour, which is Christ the Lord.",
    citation: "Luke 2:11 (KJV)"
  },

  nativity: {
    heading: "Celebrate the Birth of Jesus",
    message: "This Christmas, we pause to remember that the greatest gift is Jesus Christ. May our families grow in faith, give thanks for every blessing, and show kindness to one another. As we gather with the people we love, we celebrate the love of God made known to the world in the birth of our Savior."
  },

  newYear: {
    heading: "Happy New Year 2027",
    paragraphs: [
      "May 2027 bring new opportunities to learn, grow, strengthen our faith, and create wonderful memories.",
      "Wishing all students, parents, teachers, and families a happy, healthy, and blessed New Year!"
    ]
  },

  breakSection: {
    heading: "Christmas Break",
    lead: "School is closed from December 21, 2026, through January 1, 2027.",
    body: "Use this time to rest, worship, and enjoy the people God has placed in your life. Classes resume on Monday, January 4, 2027."
  },

  footer: {
    greeting: "Merry Christmas & Happy New Year 2027",
    blurb: "Northwest Christian School community holiday page",
    disclaimer: "This is an unofficial holiday information webpage. School dates and events are subject to change. Please confirm details with the school office and the latest newsletter."
  }
};
