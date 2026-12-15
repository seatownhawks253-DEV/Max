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
    weekId: "unit-5-express-yourself",
    weekDate: "",
    unitTitle: "Unit 5: Express Yourself!",
    quizDate: "",
    worksheetTitle: "Teacher Worksheets",
    sections: [
      {
        id: "definitions",
        type: "definitions",
        label: "Vocabulary Definitions",
        title: "Root Words and Definitions",
        directions: "Read each root word. Then study the vocabulary word, its part of speech, the definition, and the example.",
        roots: [
          { root: "dict", meaning: "say, declare", origin: "Latin" },
          { root: "scrib/script", meaning: "write", origin: "Latin" },
          { root: "graph/gram", meaning: "write, draw, describe, record", origin: "Greek" }
        ],
        words: [
          {
            id: "dictate",
            word: "dictate",
            speech: "verb",
            definition: "To speak or read something to a person who writes it down; to decree.",
            example: "For your spelling test, I will dictate the words and then you will write them down."
          },
          {
            id: "contradict",
            word: "contradict",
            speech: "verb",
            definition: "To say the opposite of something that someone else has said; to deny the truth.",
            example: "I knew my sister was exaggerating when she told her story, but I didn't want to contradict her in front of her friends."
          },
          {
            id: "edict",
            word: "edict",
            speech: "noun",
            definition: "An official order given by a person with power or by a government.",
            example: "The government issued an edict banning public protests and demonstrations."
          },
          {
            id: "autobiography",
            word: "autobiography",
            speech: "noun",
            definition: "A person's life story written by that person.",
            example: "In Helen Keller's autobiography, she describes how she learned to speak."
          },
          {
            id: "telegram",
            word: "telegram",
            speech: "noun",
            definition: "A message sent by telegraph and then delivered in written or printed form; sometimes referred to as a wire or cable.",
            example: "Before the inventions of the phone and the Internet, people sent telegrams to each other in order to communicate."
          },
          {
            id: "calligraphy",
            word: "calligraphy",
            speech: "noun",
            definition: "The art of making beautiful handwriting.",
            example: "Ben's certificate for academic achievement was handwritten in ornate and beautiful calligraphy."
          },
          {
            id: "graphic",
            word: "graphic",
            speech: "adjective",
            definition: "Shown or described in a very clear way, used especially to refer to things that are unpleasant or shocking.",
            example: "The scary, graphic movie gave me nightmares for weeks."
          },
          {
            id: "inscription",
            word: "inscription",
            speech: "noun",
            definition: "Words that are written on or cut into a surface.",
            example: "The jeweler etched a beautiful inscription inside the couple's wedding bands."
          },
          {
            id: "transcript",
            word: "transcript",
            speech: "noun",
            definition: "A written, printed, or typed copy of words that have been spoken.",
            example: "I have a transcript of Martin Luther King Jr.'s \"I Have a Dream\" speech."
          },
          {
            id: "prescription",
            word: "prescription",
            speech: "noun",
            definition: "A written message from a doctor that officially tells a patient what medicine to take.",
            example: "When I got an ear infection my doctor wrote me a prescription for antibiotics."
          }
        ]
      }
    ]
  };

  root.TEACHER_WORKSHEETS = deepFreeze(pack);
})(typeof window !== "undefined" ? window : globalThis);
