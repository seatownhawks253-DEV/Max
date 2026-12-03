/* Weekly teacher worksheet content.
   Replace this object when a new week is published.
   The page only reads this data. Students cannot edit it from the app.
   Supported section types: "definitions", "sentence-completion", "yes-no". */
(function (root) {
  "use strict";

  function deepFreeze(value) {
    if (!value || typeof value !== "object" || Object.isFrozen(value)) {
      return value;
    }
    Object.keys(value).forEach(function (key) {
      deepFreeze(value[key]);
    });
    return Object.freeze(value);
  }

  var pack = {
    weekId: "2026-12-04",
    weekDate: "December 4",
    unitTitle: "Unit 4 – Around We Go",
    quizDate: "December 4",
    worksheetTitle: "Teacher Worksheets",
    sections: [
      {
        id: "definitions",
        type: "definitions",
        label: "A. Vocabulary Definitions",
        title: "Root Words and Definitions",
        directions: "Read each root word. Then study the vocabulary word, its part of speech, and the definition.",
        roots: [
          { root: "cycl", meaning: "circle", origin: "Greek" },
          { root: "circ/circum", meaning: "around", origin: "Latin" },
          { root: "centr/center", meaning: "middle", origin: "Greek" }
        ],
        words: [
          { id: "cycle", word: "cycle", speech: "noun", definition: "A set of events or actions that happen again and again in the same order; a repeating series of events or actions." },
          { id: "cyclical", word: "cyclical", speech: "adjective", definition: "Happening again and again in the same order; happening in cycles." },
          { id: "cyclone", word: "cyclone", speech: "noun", definition: "An extremely large, powerful, and destructive storm with very high winds that turn around in an area of low pressure." },
          { id: "circumference", word: "circumference", speech: "noun", definition: "The length of a line that goes around a circle or other round shape." },
          { id: "circuit", word: "circuit", speech: "noun", definition: "The complete path that an electric current travels along." },
          { id: "circumstance", word: "circumstance", speech: "noun", definition: "A condition that surrounds or causes an event to happen." },
          { id: "circumvent", word: "circumvent", speech: "verb", definition: "To get around something in a clever and sometimes dishonest way." },
          { id: "central", word: "central", speech: "adjective", definition: "Located in the center of a thing or place." },
          { id: "concentric", word: "concentric", speech: "adjective", definition: "When two or more objects share the same center point." },
          { id: "eccentric", word: "eccentric", speech: "adjective", definition: "Tending to act in strange or unusual ways." }
        ]
      },
      {
        id: "sentences",
        type: "sentence-completion",
        label: "B. 4A: Sentence Completion",
        title: "4A: Sentence Completion",
        directions: "Complete the following sentences with the correct word from your list. Each word will be used only once.",
        wordBank: ["cycle", "cyclical", "cyclone", "circumference", "circuit", "circumstance", "circumvent", "central", "concentric", "eccentric"],
        questions: [
          { id: "s1", prompt: "The ______ of a circle is like the perimeter of a rectangle.", answer: "circumference" },
          { id: "s2", prompt: "If you throw a stone into a pond it will make ______ circles on the water's surface.", answer: "concentric" },
          { id: "s3", prompt: "In science we learned about the water ______.", answer: "cycle" },
          { id: "s4", prompt: "If there is a loose wire in your ______ the electricity will not flow through to the light bulb.", answer: "circuit" },
          { id: "s5", prompt: "There seems to be a ______ nature in history as events appear to repeat themselves.", answer: "cyclical" },
          { id: "s6", prompt: "The bank robbers tried to ______ the security cameras by turning the power off in the building.", answer: "circumvent" },
          { id: "s7", prompt: "Kansas is located in ______ United States of America.", answer: "central" },
          { id: "s8", prompt: "The wind thrashed around violently as the ______ approached.", answer: "cyclone" },
          { id: "s9", prompt: "Everyone laughed at the inventor's odd and ______ ideas.", answer: "eccentric" },
          { id: "s10", prompt: "What ______ could affect your chances of passing a test?", answer: "circumstance" }
        ]
      },
      {
        id: "yes-no",
        type: "yes-no",
        label: "C. 4B: Yes or No?",
        title: "4B: Yes or No?",
        directions: "Respond to the following statements by selecting Yes or No.",
        choices: ["Yes", "No"],
        questions: [
          { id: "y1", prompt: "A central location would be right in the middle of something.", answer: "Yes" },
          { id: "y2", prompt: "A circumstance is the distance around the outside of a circle.", answer: "No" },
          { id: "y3", prompt: "A cycle is unpredictable and random.", answer: "No" },
          { id: "y4", prompt: "If you circumvent something you found a way around it.", answer: "Yes" },
          { id: "y5", prompt: "Concentric circles all share the same circumference.", answer: "No" },
          { id: "y6", prompt: "An eccentric person probably blends in with his/her peers.", answer: "No" },
          { id: "y7", prompt: "The flow of water throughout the pipes in your home is an example of a circuit.", answer: "Yes" },
          { id: "y8", prompt: "A cyclone gets its name from its circular rotation.", answer: "Yes" },
          { id: "y9", prompt: "A circle's circumference is the same as its width.", answer: "No" },
          { id: "y10", prompt: "Something can be described as cyclical if it has repeated phases or events.", answer: "Yes" }
        ]
      }
    ]
  };

  root.TEACHER_WORKSHEETS = deepFreeze(pack);
})(typeof window !== "undefined" ? window : globalThis);
