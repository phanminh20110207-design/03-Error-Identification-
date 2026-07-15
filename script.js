const QUESTIONS = [
  {
    "number": 1,
    "sentence": "Electric wires carry current for lighting and outlets designing for household appliances.",
    "options": [
      {
        "letter": "A",
        "text": "Electric"
      },
      {
        "letter": "B",
        "text": "carry current"
      },
      {
        "letter": "C",
        "text": "lighting"
      },
      {
        "letter": "D",
        "text": "designing"
      }
    ],
    "answer": "D",
    "correction": "designed",
    "explanation": "Use the past participle “designed” to modify “outlets”: outlets designed for household appliances.",
    "correctedSentence": "Electric wires carry current for lighting and outlets designed for household appliances."
  },
  {
    "number": 2,
    "sentence": "Technology is define as the tools, skills, and methods that are necessary to produce goods.",
    "options": [
      {
        "letter": "A",
        "text": "is define"
      },
      {
        "letter": "B",
        "text": "the tools"
      },
      {
        "letter": "C",
        "text": "that are"
      },
      {
        "letter": "D",
        "text": "to produce"
      }
    ],
    "answer": "A",
    "correction": "is defined",
    "explanation": "The sentence requires the passive form “be + past participle”: is defined.",
    "correctedSentence": "Technology is defined as the tools, skills, and methods that are necessary to produce goods."
  },
  {
    "number": 3,
    "sentence": "The planet Mercury rotates slow than any other planet except Venus.",
    "options": [
      {
        "letter": "A",
        "text": "rotates"
      },
      {
        "letter": "B",
        "text": "slow"
      },
      {
        "letter": "C",
        "text": "other planet"
      },
      {
        "letter": "D",
        "text": "except"
      }
    ],
    "answer": "B",
    "correction": "more slowly",
    "explanation": "“Rotates” needs an adverb, and the word “than” requires the comparative form: more slowly.",
    "correctedSentence": "The planet Mercury rotates more slowly than any other planet except Venus."
  },
  {
    "number": 4,
    "sentence": "Between all the photographs she showed me, there was only one of her husband.",
    "options": [
      {
        "letter": "A",
        "text": "Between"
      },
      {
        "letter": "B",
        "text": "the"
      },
      {
        "letter": "C",
        "text": "me"
      },
      {
        "letter": "D",
        "text": "one"
      }
    ],
    "answer": "A",
    "correction": "Among",
    "explanation": "Use “among” when referring to more than two items.",
    "correctedSentence": "Among all the photographs she showed me, there was only one of her husband."
  },
  {
    "number": 5,
    "sentence": "The letters written by the man was translating into Vietnamese by my sister.",
    "options": [
      {
        "letter": "A",
        "text": "into"
      },
      {
        "letter": "B",
        "text": "written"
      },
      {
        "letter": "C",
        "text": "by my sister"
      },
      {
        "letter": "D",
        "text": "was translating"
      }
    ],
    "answer": "D",
    "correction": "were translated",
    "explanation": "“The letters” is plural and receives the action, so a plural passive verb is needed: were translated.",
    "correctedSentence": "The letters written by the man were translated into Vietnamese by my sister."
  },
  {
    "number": 6,
    "sentence": "Some bacteria are extremely harmful, but others are regular used in producing foods.",
    "options": [
      {
        "letter": "A",
        "text": "extremely harmful"
      },
      {
        "letter": "B",
        "text": "producing foods"
      },
      {
        "letter": "C",
        "text": "Some bacteria"
      },
      {
        "letter": "D",
        "text": "regular used"
      }
    ],
    "answer": "D",
    "correction": "regularly used",
    "explanation": "An adverb is needed to modify “used”; therefore, use “regularly.”",
    "correctedSentence": "Some bacteria are extremely harmful, but others are regularly used in producing foods."
  },
  {
    "number": 7,
    "sentence": "Men and women in the Peace Corps work with people in developing countries to help them improving their living conditions.",
    "options": [
      {
        "letter": "A",
        "text": "work"
      },
      {
        "letter": "B",
        "text": "developing"
      },
      {
        "letter": "C",
        "text": "improving"
      },
      {
        "letter": "D",
        "text": "living"
      }
    ],
    "answer": "C",
    "correction": "improve",
    "explanation": "After “help + object,” use the bare infinitive or the to-infinitive: help them improve / to improve.",
    "correctedSentence": "Men and women in the Peace Corps work with people in developing countries to help them improve their living conditions."
  },
  {
    "number": 8,
    "sentence": "Because his sickness, he didn't take part in the English competition held last Sunday.",
    "options": [
      {
        "letter": "A",
        "text": "Because"
      },
      {
        "letter": "B",
        "text": "take"
      },
      {
        "letter": "C",
        "text": "in"
      },
      {
        "letter": "D",
        "text": "held"
      }
    ],
    "answer": "A",
    "correction": "Because of",
    "explanation": "“Because” introduces a clause; “because of” is followed by a noun phrase such as “his sickness.”",
    "correctedSentence": "Because of his sickness, he didn't take part in the English competition held last Sunday."
  },
  {
    "number": 9,
    "sentence": "I found my new contact lenses strangely at first, but I got used to them in the end.",
    "options": [
      {
        "letter": "A",
        "text": "my new"
      },
      {
        "letter": "B",
        "text": "strangely"
      },
      {
        "letter": "C",
        "text": "got used"
      },
      {
        "letter": "D",
        "text": "in the end"
      }
    ],
    "answer": "B",
    "correction": "strange",
    "explanation": "After “find + object,” use an adjective as the object complement: found the lenses strange.",
    "correctedSentence": "I found my new contact lenses strange at first, but I got used to them in the end."
  },
  {
    "number": 10,
    "sentence": "Although not widely sold, that book is considered to be best book on the subject.",
    "options": [
      {
        "letter": "A",
        "text": "Although"
      },
      {
        "letter": "B",
        "text": "sold"
      },
      {
        "letter": "C",
        "text": "best"
      },
      {
        "letter": "D",
        "text": "on"
      }
    ],
    "answer": "C",
    "correction": "the best",
    "explanation": "A superlative adjective normally takes the definite article “the.”",
    "correctedSentence": "Although not widely sold, that book is considered to be the best book on the subject."
  },
  {
    "number": 11,
    "sentence": "Dreaming, like all other mental processes, it is a product of the brain and its activity.",
    "options": [
      {
        "letter": "A",
        "text": "like all"
      },
      {
        "letter": "B",
        "text": "it is"
      },
      {
        "letter": "C",
        "text": "of the brain"
      },
      {
        "letter": "D",
        "text": "its activity"
      }
    ],
    "answer": "B",
    "correction": "is",
    "explanation": "“Dreaming” is already the subject, so the pronoun “it” creates an unnecessary double subject.",
    "correctedSentence": "Dreaming, like all other mental processes, is a product of the brain and its activity."
  },
  {
    "number": 12,
    "sentence": "In the future, we will certainly lead a more healthier life.",
    "options": [
      {
        "letter": "A",
        "text": "In"
      },
      {
        "letter": "B",
        "text": "will"
      },
      {
        "letter": "C",
        "text": "certainly"
      },
      {
        "letter": "D",
        "text": "more"
      }
    ],
    "answer": "D",
    "correction": "healthier",
    "explanation": "Do not use “more” with an adjective that already has the comparative ending “-er.”",
    "correctedSentence": "In the future, we will certainly lead a healthier life."
  },
  {
    "number": 13,
    "sentence": "The scholarship that Wilson received to study history at Cambridge presented an unique opportunity.",
    "options": [
      {
        "letter": "A",
        "text": "that"
      },
      {
        "letter": "B",
        "text": "history"
      },
      {
        "letter": "C",
        "text": "at Cambridge"
      },
      {
        "letter": "D",
        "text": "an"
      }
    ],
    "answer": "D",
    "correction": "a",
    "explanation": "“Unique” begins with the consonant sound /j/, so use “a,” not “an.”",
    "correctedSentence": "The scholarship that Wilson received to study history at Cambridge presented a unique opportunity."
  },
  {
    "number": 14,
    "sentence": "Amelia Earhart, the first woman to fly solo across the Atlantic, disappeared on June 1937 while attempting to fly around the world.",
    "options": [
      {
        "letter": "A",
        "text": "to fly"
      },
      {
        "letter": "B",
        "text": "the Atlantic"
      },
      {
        "letter": "C",
        "text": "on"
      },
      {
        "letter": "D",
        "text": "attempting"
      }
    ],
    "answer": "C",
    "correction": "in",
    "explanation": "Use “in” with months and years: in June 1937.",
    "correctedSentence": "Amelia Earhart, the first woman to fly solo across the Atlantic, disappeared in June 1937 while attempting to fly around the world."
  },
  {
    "number": 15,
    "sentence": "The closer it gets to December 21, the first day of winter, the short the days become.",
    "options": [
      {
        "letter": "A",
        "text": "gets to"
      },
      {
        "letter": "B",
        "text": "first day"
      },
      {
        "letter": "C",
        "text": "short"
      },
      {
        "letter": "D",
        "text": "become"
      }
    ],
    "answer": "C",
    "correction": "shorter",
    "explanation": "The correlative comparative structure is “the + comparative..., the + comparative....”",
    "correctedSentence": "The closer it gets to December 21, the first day of winter, the shorter the days become."
  },
  {
    "number": 16,
    "sentence": "When the chemicals inside a cell no longer produce ions, the cell stops to function.",
    "options": [
      {
        "letter": "A",
        "text": "When"
      },
      {
        "letter": "B",
        "text": "inside"
      },
      {
        "letter": "C",
        "text": "no longer"
      },
      {
        "letter": "D",
        "text": "to function"
      }
    ],
    "answer": "D",
    "correction": "functioning",
    "explanation": "“Stop doing something” means cease an activity. “Stop to do” means pause another activity in order to do it.",
    "correctedSentence": "When the chemicals inside a cell no longer produce ions, the cell stops functioning."
  },
  {
    "number": 17,
    "sentence": "One or the other of the secretaries have to attend the meeting. But both of them are reluctant to do so.",
    "options": [
      {
        "letter": "A",
        "text": "One or the other"
      },
      {
        "letter": "B",
        "text": "have to"
      },
      {
        "letter": "C",
        "text": "both of them"
      },
      {
        "letter": "D",
        "text": "to do so"
      }
    ],
    "answer": "B",
    "correction": "has to",
    "explanation": "The subject “one or the other” is singular, so it takes “has.”",
    "correctedSentence": "One or the other of the secretaries has to attend the meeting. But both of them are reluctant to do so."
  },
  {
    "number": 18,
    "sentence": "The populace was so terrified of the tornado that however town she visited she found villages deserted of inhabitants and livestock.",
    "options": [
      {
        "letter": "A",
        "text": "The"
      },
      {
        "letter": "B",
        "text": "so terrified of"
      },
      {
        "letter": "C",
        "text": "however"
      },
      {
        "letter": "D",
        "text": "villages deserted"
      }
    ],
    "answer": "C",
    "correction": "whatever",
    "explanation": "“Whatever town” means any town that she visited. “However” cannot directly determine the noun “town.”",
    "correctedSentence": "The populace was so terrified of the tornado that whatever town she visited, she found villages deserted of inhabitants and livestock."
  },
  {
    "number": 19,
    "sentence": "Students are not allowed to handle these chemicals if they are under the supervision of a teacher.",
    "options": [
      {
        "letter": "A",
        "text": "are"
      },
      {
        "letter": "B",
        "text": "these"
      },
      {
        "letter": "C",
        "text": "if"
      },
      {
        "letter": "D",
        "text": "of"
      }
    ],
    "answer": "C",
    "correction": "unless",
    "explanation": "The intended meaning is that students may handle the chemicals only when supervised; therefore, use “unless.”",
    "correctedSentence": "Students are not allowed to handle these chemicals unless they are under the supervision of a teacher."
  },
  {
    "number": 20,
    "sentence": "Taking a trip to the foreign country is a good way to practice a second language, but it is too expensive for many people.",
    "options": [
      {
        "letter": "A",
        "text": "the foreign country"
      },
      {
        "letter": "B",
        "text": "good way"
      },
      {
        "letter": "C",
        "text": "a second language"
      },
      {
        "letter": "D",
        "text": "too expensive"
      }
    ],
    "answer": "A",
    "correction": "a foreign country",
    "explanation": "The sentence refers to any foreign country, not one specific country, so use the indefinite article “a.”",
    "correctedSentence": "Taking a trip to a foreign country is a good way to practice a second language, but it is too expensive for many people."
  },
  {
    "number": 21,
    "sentence": "If you record people spoke a disappearing language, you can keep important information about both the language and its speakers.",
    "options": [
      {
        "letter": "A",
        "text": "spoke"
      },
      {
        "letter": "B",
        "text": "disappearing"
      },
      {
        "letter": "C",
        "text": "keep"
      },
      {
        "letter": "D",
        "text": "about both"
      }
    ],
    "answer": "A",
    "correction": "speaking",
    "explanation": "Use a present participle to shorten the relative clause “people who speak a disappearing language.”",
    "correctedSentence": "If you record people speaking a disappearing language, you can keep important information about both the language and its speakers."
  },
  {
    "number": 22,
    "sentence": "Alice in Wonderland, first published in 1865, has since being translated into thirty languages.",
    "options": [
      {
        "letter": "A",
        "text": "published"
      },
      {
        "letter": "B",
        "text": "has"
      },
      {
        "letter": "C",
        "text": "being"
      },
      {
        "letter": "D",
        "text": "languages"
      }
    ],
    "answer": "C",
    "correction": "been",
    "explanation": "The present perfect passive is formed with “has/have been + past participle.”",
    "correctedSentence": "Alice in Wonderland, first published in 1865, has since been translated into thirty languages."
  },
  {
    "number": 23,
    "sentence": "Modern art is on display at the Guggenheim Museum, a building with an unusually design.",
    "options": [
      {
        "letter": "A",
        "text": "Modern art"
      },
      {
        "letter": "B",
        "text": "display"
      },
      {
        "letter": "C",
        "text": "a building"
      },
      {
        "letter": "D",
        "text": "unusually"
      }
    ],
    "answer": "D",
    "correction": "unusual",
    "explanation": "An adjective is needed before the noun “design,” not an adverb.",
    "correctedSentence": "Modern art is on display at the Guggenheim Museum, a building with an unusual design."
  },
  {
    "number": 24,
    "sentence": "Parents can help to solve their children's learn problems by volunteering in the classroom.",
    "options": [
      {
        "letter": "A",
        "text": "to solve"
      },
      {
        "letter": "B",
        "text": "learn problems"
      },
      {
        "letter": "C",
        "text": "volunteering"
      },
      {
        "letter": "D",
        "text": "the"
      }
    ],
    "answer": "B",
    "correction": "learning problems",
    "explanation": "Use the gerund/attributive form “learning” before the noun “problems.”",
    "correctedSentence": "Parents can help to solve their children's learning problems by volunteering in the classroom."
  },
  {
    "number": 25,
    "sentence": "Although I didn't personally see who was responsible for this mess, but I think I can make a guess.",
    "options": [
      {
        "letter": "A",
        "text": "personally"
      },
      {
        "letter": "B",
        "text": "for"
      },
      {
        "letter": "C",
        "text": "but"
      },
      {
        "letter": "D",
        "text": "make"
      }
    ],
    "answer": "C",
    "correction": "remove “but”",
    "explanation": "Do not use both “although” and “but” to connect the same two clauses.",
    "correctedSentence": "Although I didn't personally see who was responsible for this mess, I think I can make a guess."
  },
  {
    "number": 26,
    "sentence": "What surprised me most was that he kept smiling even after so many insults directing at him.",
    "options": [
      {
        "letter": "A",
        "text": "was that"
      },
      {
        "letter": "B",
        "text": "kept smiling"
      },
      {
        "letter": "C",
        "text": "so"
      },
      {
        "letter": "D",
        "text": "directing"
      }
    ],
    "answer": "D",
    "correction": "directed",
    "explanation": "The insults receive the action, so use the past participle “directed.”",
    "correctedSentence": "What surprised me most was that he kept smiling even after so many insults directed at him."
  },
  {
    "number": 27,
    "sentence": "Electric wires carry current for lighting and outlets designing for household appliances.",
    "options": [
      {
        "letter": "A",
        "text": "Electric"
      },
      {
        "letter": "B",
        "text": "carry current"
      },
      {
        "letter": "C",
        "text": "lighting"
      },
      {
        "letter": "D",
        "text": "designing"
      }
    ],
    "answer": "D",
    "correction": "designed",
    "explanation": "Use the past participle “designed” to modify “outlets.” This question repeats Question 1 in the source file.",
    "correctedSentence": "Electric wires carry current for lighting and outlets designed for household appliances."
  },
  {
    "number": 28,
    "sentence": "Having finished his term paper before the deadline, it was delivered to the professor before the class.",
    "options": [
      {
        "letter": "A",
        "text": "Having finished"
      },
      {
        "letter": "B",
        "text": "before the deadline"
      },
      {
        "letter": "C",
        "text": "it was delivered"
      },
      {
        "letter": "D",
        "text": "before the class"
      }
    ],
    "answer": "C",
    "correction": "he delivered it",
    "explanation": "The understood subject of “Having finished...” must be the person who finished the paper. “It” creates a dangling modifier.",
    "correctedSentence": "Having finished his term paper before the deadline, he delivered it to the professor before the class."
  },
  {
    "number": 29,
    "sentence": "Animals and man use the energy finding in food to operate their body and muscles.",
    "options": [
      {
        "letter": "A",
        "text": "Animals and man"
      },
      {
        "letter": "B",
        "text": "finding"
      },
      {
        "letter": "C",
        "text": "operate"
      },
      {
        "letter": "D",
        "text": "muscles"
      }
    ],
    "answer": "B",
    "correction": "found",
    "explanation": "The energy is located in food, so use the passive participle “found.”",
    "correctedSentence": "Animals and man use the energy found in food to operate their body and muscles."
  },
  {
    "number": 30,
    "sentence": "A basic knowledge of social studies, such as history and geography, are considered a basic part of the education of every child.",
    "options": [
      {
        "letter": "A",
        "text": "A basic knowledge"
      },
      {
        "letter": "B",
        "text": "such as"
      },
      {
        "letter": "C",
        "text": "are"
      },
      {
        "letter": "D",
        "text": "considered"
      }
    ],
    "answer": "C",
    "correction": "is",
    "explanation": "The head subject is the singular noun “knowledge,” so the verb must be singular.",
    "correctedSentence": "A basic knowledge of social studies, such as history and geography, is considered a basic part of the education of every child."
  },
  {
    "number": 31,
    "sentence": "Each of the students have completed the assignment on time.",
    "options": [
      {
        "letter": "A",
        "text": "Each of"
      },
      {
        "letter": "B",
        "text": "the students"
      },
      {
        "letter": "C",
        "text": "have completed"
      },
      {
        "letter": "D",
        "text": "on time"
      }
    ],
    "answer": "C",
    "correction": "has completed",
    "explanation": "“Each” is singular and takes a singular verb.",
    "correctedSentence": "Each of the students has completed the assignment on time."
  },
  {
    "number": 32,
    "sentence": "The final report must be submit before Friday afternoon.",
    "options": [
      {
        "letter": "A",
        "text": "The final report"
      },
      {
        "letter": "B",
        "text": "must be submit"
      },
      {
        "letter": "C",
        "text": "before Friday"
      },
      {
        "letter": "D",
        "text": "afternoon"
      }
    ],
    "answer": "B",
    "correction": "must be submitted",
    "explanation": "A passive construction after a modal uses “modal + be + past participle.”",
    "correctedSentence": "The final report must be submitted before Friday afternoon."
  },
  {
    "number": 33,
    "sentence": "My brother speaks English very fluent, even though he has never lived abroad.",
    "options": [
      {
        "letter": "A",
        "text": "speaks English"
      },
      {
        "letter": "B",
        "text": "very fluent"
      },
      {
        "letter": "C",
        "text": "even though"
      },
      {
        "letter": "D",
        "text": "lived abroad"
      }
    ],
    "answer": "B",
    "correction": "very fluently",
    "explanation": "An adverb is needed to modify the verb “speaks.”",
    "correctedSentence": "My brother speaks English very fluently, even though he has never lived abroad."
  },
  {
    "number": 34,
    "sentence": "This exercise is much more easier than the previous one.",
    "options": [
      {
        "letter": "A",
        "text": "This exercise"
      },
      {
        "letter": "B",
        "text": "is much"
      },
      {
        "letter": "C",
        "text": "more easier"
      },
      {
        "letter": "D",
        "text": "the previous one"
      }
    ],
    "answer": "C",
    "correction": "much easier",
    "explanation": "Do not use both “more” and the comparative ending “-er.” “Much” may intensify “easier.”",
    "correctedSentence": "This exercise is much easier than the previous one."
  },
  {
    "number": 35,
    "sentence": "She is interested on learning more about environmental protection.",
    "options": [
      {
        "letter": "A",
        "text": "is interested"
      },
      {
        "letter": "B",
        "text": "on learning"
      },
      {
        "letter": "C",
        "text": "more about"
      },
      {
        "letter": "D",
        "text": "environmental protection"
      }
    ],
    "answer": "B",
    "correction": "in learning",
    "explanation": "The correct preposition after “interested” is “in.”",
    "correctedSentence": "She is interested in learning more about environmental protection."
  },
  {
    "number": 36,
    "sentence": "The teacher suggested to review the vocabulary before taking the test.",
    "options": [
      {
        "letter": "A",
        "text": "The teacher"
      },
      {
        "letter": "B",
        "text": "suggested to review"
      },
      {
        "letter": "C",
        "text": "the vocabulary"
      },
      {
        "letter": "D",
        "text": "before taking"
      }
    ],
    "answer": "B",
    "correction": "suggested reviewing",
    "explanation": "“Suggest” is followed by a gerund or a that-clause, not a to-infinitive.",
    "correctedSentence": "The teacher suggested reviewing the vocabulary before taking the test."
  },
  {
    "number": 37,
    "sentence": "He hopes to study at an European university after graduation.",
    "options": [
      {
        "letter": "A",
        "text": "hopes to study"
      },
      {
        "letter": "B",
        "text": "at"
      },
      {
        "letter": "C",
        "text": "an European university"
      },
      {
        "letter": "D",
        "text": "after graduation"
      }
    ],
    "answer": "C",
    "correction": "a European university",
    "explanation": "“European” begins with the consonant sound /j/, so use “a.”",
    "correctedSentence": "He hopes to study at a European university after graduation."
  },
  {
    "number": 38,
    "sentence": "The novel who won the international award was written by a young author.",
    "options": [
      {
        "letter": "A",
        "text": "The novel"
      },
      {
        "letter": "B",
        "text": "who won"
      },
      {
        "letter": "C",
        "text": "was written"
      },
      {
        "letter": "D",
        "text": "by a young author"
      }
    ],
    "answer": "B",
    "correction": "that/which won",
    "explanation": "Use “who” for people and “that” or “which” for things.",
    "correctedSentence": "The novel that won the international award was written by a young author."
  },
  {
    "number": 39,
    "sentence": "She has worked at this company since she graduates from university.",
    "options": [
      {
        "letter": "A",
        "text": "has worked"
      },
      {
        "letter": "B",
        "text": "at this company"
      },
      {
        "letter": "C",
        "text": "since"
      },
      {
        "letter": "D",
        "text": "graduates"
      }
    ],
    "answer": "D",
    "correction": "graduated",
    "explanation": "After “since,” use the past simple for the completed starting event.",
    "correctedSentence": "She has worked at this company since she graduated from university."
  },
  {
    "number": 40,
    "sentence": "If I had enough money, I will buy a new laptop for my studies.",
    "options": [
      {
        "letter": "A",
        "text": "had"
      },
      {
        "letter": "B",
        "text": "enough money"
      },
      {
        "letter": "C",
        "text": "will buy"
      },
      {
        "letter": "D",
        "text": "for my studies"
      }
    ],
    "answer": "C",
    "correction": "would buy",
    "explanation": "This is the second conditional: if + past simple, would + base verb.",
    "correctedSentence": "If I had enough money, I would buy a new laptop for my studies."
  },
  {
    "number": 41,
    "sentence": "Although the weather was terrible, but the match continued as planned.",
    "options": [
      {
        "letter": "A",
        "text": "Although"
      },
      {
        "letter": "B",
        "text": "was terrible"
      },
      {
        "letter": "C",
        "text": "but"
      },
      {
        "letter": "D",
        "text": "as planned"
      }
    ],
    "answer": "C",
    "correction": "remove “but”",
    "explanation": "“Although” already marks contrast, so “but” is unnecessary.",
    "correctedSentence": "Although the weather was terrible, the match continued as planned."
  },
  {
    "number": 42,
    "sentence": "Neither the manager nor the assistants was aware of the recent change.",
    "options": [
      {
        "letter": "A",
        "text": "Neither"
      },
      {
        "letter": "B",
        "text": "nor the assistants"
      },
      {
        "letter": "C",
        "text": "was aware"
      },
      {
        "letter": "D",
        "text": "recent change"
      }
    ],
    "answer": "C",
    "correction": "were aware",
    "explanation": "With “neither...nor,” the verb normally agrees with the nearer subject, “assistants,” which is plural.",
    "correctedSentence": "Neither the manager nor the assistants were aware of the recent change."
  },
  {
    "number": 43,
    "sentence": "The website provides many useful informations for international students.",
    "options": [
      {
        "letter": "A",
        "text": "The website"
      },
      {
        "letter": "B",
        "text": "provides"
      },
      {
        "letter": "C",
        "text": "useful informations"
      },
      {
        "letter": "D",
        "text": "international students"
      }
    ],
    "answer": "C",
    "correction": "useful information",
    "explanation": "“Information” is an uncountable noun and does not normally take a plural “-s.”",
    "correctedSentence": "The website provides a lot of useful information for international students."
  },
  {
    "number": 44,
    "sentence": "Less students attended the workshop this year than last year.",
    "options": [
      {
        "letter": "A",
        "text": "Less students"
      },
      {
        "letter": "B",
        "text": "attended"
      },
      {
        "letter": "C",
        "text": "this year"
      },
      {
        "letter": "D",
        "text": "than last year"
      }
    ],
    "answer": "A",
    "correction": "Fewer students",
    "explanation": "Use “fewer” with plural countable nouns such as “students.”",
    "correctedSentence": "Fewer students attended the workshop this year than last year."
  },
  {
    "number": 45,
    "sentence": "The students completed the project successful and presented it to the class.",
    "options": [
      {
        "letter": "A",
        "text": "completed"
      },
      {
        "letter": "B",
        "text": "the project"
      },
      {
        "letter": "C",
        "text": "successful"
      },
      {
        "letter": "D",
        "text": "presented it"
      }
    ],
    "answer": "C",
    "correction": "successfully",
    "explanation": "An adverb is needed to modify the verb “completed.”",
    "correctedSentence": "The students completed the project successfully and presented it to the class."
  },
  {
    "number": 46,
    "sentence": "The teacher’s joke made everyone to laugh during the lesson.",
    "options": [
      {
        "letter": "A",
        "text": "The teacher’s joke"
      },
      {
        "letter": "B",
        "text": "made"
      },
      {
        "letter": "C",
        "text": "everyone to laugh"
      },
      {
        "letter": "D",
        "text": "during the lesson"
      }
    ],
    "answer": "C",
    "correction": "everyone laugh",
    "explanation": "The causative structure is “make + object + bare infinitive.”",
    "correctedSentence": "The teacher’s joke made everyone laugh during the lesson."
  },
  {
    "number": 47,
    "sentence": "You should to check your answers carefully before submitting the test.",
    "options": [
      {
        "letter": "A",
        "text": "should to check"
      },
      {
        "letter": "B",
        "text": "your answers"
      },
      {
        "letter": "C",
        "text": "carefully"
      },
      {
        "letter": "D",
        "text": "before submitting"
      }
    ],
    "answer": "A",
    "correction": "should check",
    "explanation": "A modal verb is followed by the base form without “to.”",
    "correctedSentence": "You should check your answers carefully before submitting the test."
  },
  {
    "number": 48,
    "sentence": "She enjoys reading novels, swimming, and to ride her bicycle in the park.",
    "options": [
      {
        "letter": "A",
        "text": "enjoys"
      },
      {
        "letter": "B",
        "text": "reading novels"
      },
      {
        "letter": "C",
        "text": "swimming"
      },
      {
        "letter": "D",
        "text": "to ride"
      }
    ],
    "answer": "D",
    "correction": "riding",
    "explanation": "Items in a series should have parallel grammatical forms: reading, swimming, and riding.",
    "correctedSentence": "She enjoys reading novels, swimming, and riding her bicycle in the park."
  },
  {
    "number": 49,
    "sentence": "Walking through the park, the flowers looked especially beautiful in the sunlight.",
    "options": [
      {
        "letter": "A",
        "text": "Walking through"
      },
      {
        "letter": "B",
        "text": "the park"
      },
      {
        "letter": "C",
        "text": "the flowers"
      },
      {
        "letter": "D",
        "text": "looked especially beautiful"
      }
    ],
    "answer": "C",
    "correction": "I noticed the flowers",
    "explanation": "The noun after the opening participial phrase must be the person doing the walking. Otherwise, the sentence has a dangling modifier.",
    "correctedSentence": "Walking through the park, I noticed that the flowers looked especially beautiful in the sunlight."
  },
  {
    "number": 50,
    "sentence": "The number of online learners have increased significantly this year.",
    "options": [
      {
        "letter": "A",
        "text": "The number"
      },
      {
        "letter": "B",
        "text": "of online learners"
      },
      {
        "letter": "C",
        "text": "have increased"
      },
      {
        "letter": "D",
        "text": "this year"
      }
    ],
    "answer": "C",
    "correction": "has increased",
    "explanation": "The subject is the singular phrase “the number,” so use a singular verb.",
    "correctedSentence": "The number of online learners has increased significantly this year."
  },
  {
    "number": 51,
    "sentence": "She is one of the most talented student in our English class.",
    "options": [
      {
        "letter": "A",
        "text": "is"
      },
      {
        "letter": "B",
        "text": "one of"
      },
      {
        "letter": "C",
        "text": "the most talented student"
      },
      {
        "letter": "D",
        "text": "in our English class"
      }
    ],
    "answer": "C",
    "correction": "the most talented students",
    "explanation": "The pattern is “one of the + superlative + plural noun.”",
    "correctedSentence": "She is one of the most talented students in our English class."
  },
  {
    "number": 52,
    "sentence": "The new sports centre has been build near the university campus.",
    "options": [
      {
        "letter": "A",
        "text": "The new sports centre"
      },
      {
        "letter": "B",
        "text": "has been"
      },
      {
        "letter": "C",
        "text": "build"
      },
      {
        "letter": "D",
        "text": "near the university campus"
      }
    ],
    "answer": "C",
    "correction": "built",
    "explanation": "The present perfect passive requires the past participle: has been built.",
    "correctedSentence": "The new sports centre has been built near the university campus."
  },
  {
    "number": 53,
    "sentence": "He is used to get up early because he starts work at seven.",
    "options": [
      {
        "letter": "A",
        "text": "is used"
      },
      {
        "letter": "B",
        "text": "to get up"
      },
      {
        "letter": "C",
        "text": "because"
      },
      {
        "letter": "D",
        "text": "starts work"
      }
    ],
    "answer": "B",
    "correction": "to getting up",
    "explanation": "In “be used to,” the word “to” is a preposition and is followed by a noun or gerund.",
    "correctedSentence": "He is used to getting up early because he starts work at seven."
  },
  {
    "number": 54,
    "sentence": "Despite of feeling tired, she continued working until midnight.",
    "options": [
      {
        "letter": "A",
        "text": "Despite of"
      },
      {
        "letter": "B",
        "text": "feeling tired"
      },
      {
        "letter": "C",
        "text": "continued working"
      },
      {
        "letter": "D",
        "text": "until midnight"
      }
    ],
    "answer": "A",
    "correction": "Despite",
    "explanation": "Use “despite + noun/gerund” or “in spite of + noun/gerund,” but not “despite of.”",
    "correctedSentence": "Despite feeling tired, she continued working until midnight."
  },
  {
    "number": 55,
    "sentence": "The house where we bought last year needs several major repairs.",
    "options": [
      {
        "letter": "A",
        "text": "The house"
      },
      {
        "letter": "B",
        "text": "where"
      },
      {
        "letter": "C",
        "text": "last year"
      },
      {
        "letter": "D",
        "text": "several major repairs"
      }
    ],
    "answer": "B",
    "correction": "that/which",
    "explanation": "“House” is the object of “bought,” so use “that” or “which,” not the place adverb “where.”",
    "correctedSentence": "The house that we bought last year needs several major repairs."
  },
  {
    "number": 56,
    "sentence": "It was such difficult question that nobody in the class could answer it.",
    "options": [
      {
        "letter": "A",
        "text": "It was"
      },
      {
        "letter": "B",
        "text": "such difficult question"
      },
      {
        "letter": "C",
        "text": "nobody"
      },
      {
        "letter": "D",
        "text": "could answer"
      }
    ],
    "answer": "B",
    "correction": "such a difficult question",
    "explanation": "With a singular countable noun, use “such + a/an + adjective + noun.”",
    "correctedSentence": "It was such a difficult question that nobody in the class could answer it."
  },
  {
    "number": 57,
    "sentence": "There are too much cars on the road during the morning rush hour.",
    "options": [
      {
        "letter": "A",
        "text": "There are"
      },
      {
        "letter": "B",
        "text": "too much cars"
      },
      {
        "letter": "C",
        "text": "on the road"
      },
      {
        "letter": "D",
        "text": "during the morning rush hour"
      }
    ],
    "answer": "B",
    "correction": "too many cars",
    "explanation": "Use “many” with plural countable nouns and “much” with uncountable nouns.",
    "correctedSentence": "There are too many cars on the road during the morning rush hour."
  },
  {
    "number": 58,
    "sentence": "She was too nervous that she could not speak clearly during the interview.",
    "options": [
      {
        "letter": "A",
        "text": "was"
      },
      {
        "letter": "B",
        "text": "too nervous that"
      },
      {
        "letter": "C",
        "text": "could not speak"
      },
      {
        "letter": "D",
        "text": "during the interview"
      }
    ],
    "answer": "B",
    "correction": "so nervous that",
    "explanation": "Use “so + adjective + that-clause.” Alternatively: “too nervous to speak clearly.”",
    "correctedSentence": "She was so nervous that she could not speak clearly during the interview."
  },
  {
    "number": 59,
    "sentence": "He hardly never arrives late for class because he lives near the school.",
    "options": [
      {
        "letter": "A",
        "text": "hardly never"
      },
      {
        "letter": "B",
        "text": "arrives late"
      },
      {
        "letter": "C",
        "text": "because"
      },
      {
        "letter": "D",
        "text": "near the school"
      }
    ],
    "answer": "A",
    "correction": "hardly ever",
    "explanation": "“Hardly” is already negative in meaning, so “hardly never” creates a nonstandard double negative.",
    "correctedSentence": "He hardly ever arrives late for class because he lives near the school."
  },
  {
    "number": 60,
    "sentence": "It was not until midnight when the electricity came back on.",
    "options": [
      {
        "letter": "A",
        "text": "It was not"
      },
      {
        "letter": "B",
        "text": "until midnight"
      },
      {
        "letter": "C",
        "text": "when"
      },
      {
        "letter": "D",
        "text": "came back on"
      }
    ],
    "answer": "C",
    "correction": "that",
    "explanation": "The cleft structure is “It was not until... that....”",
    "correctedSentence": "It was not until midnight that the electricity came back on."
  }
];

const STORAGE_KEY = "error-identification-60-v1";
const THEME_KEY = "error-identification-theme";
const FONT_KEY = "error-identification-font";

const state = {
  answers: {},
  checked: false,
  revealAll: false,
  activeSet: 0,
  filter: "all",
  search: ""
};

const els = {
  container: document.getElementById("questionsContainer"),
  emptyState: document.getElementById("emptyState"),
  progressText: document.getElementById("progressText"),
  progressFill: document.getElementById("progressFill"),
  scoreText: document.getElementById("scoreText"),
  answeredMini: document.getElementById("answeredMini"),
  checkBtn: document.getElementById("checkBtn"),
  resetBtn: document.getElementById("resetBtn"),
  revealAllBtn: document.getElementById("revealAllBtn"),
  answerKeySection: document.getElementById("answerKeySection"),
  answerKeyGrid: document.getElementById("answerKeyGrid"),
  setTabs: document.getElementById("setTabs"),
  searchInput: document.getElementById("searchInput"),
  themeToggle: document.getElementById("themeToggle"),
  increaseFont: document.getElementById("increaseFont"),
  decreaseFont: document.getElementById("decreaseFont"),
  printBtn: document.getElementById("printBtn"),
  toast: document.getElementById("toast")
};

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ answers: state.answers }));
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && saved.answers) state.answers = saved.answers;
  } catch (error) {
    console.warn("Could not load saved quiz state.", error);
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getVisibleQuestions() {
  const setStart = state.activeSet === 0 ? 1 : (state.activeSet - 1) * 10 + 1;
  const setEnd = state.activeSet === 0 ? 60 : setStart + 9;
  const term = state.search.trim().toLowerCase();

  return QUESTIONS.filter((question) => {
    const inSet = question.number >= setStart && question.number <= setEnd;
    const selected = state.answers[question.number];
    const matchesFilter =
      state.filter === "all" ||
      (state.filter === "unanswered" && !selected) ||
      (state.filter === "incorrect" && state.checked && selected !== question.answer);

    const searchable = [
      question.sentence,
      question.correction,
      question.explanation,
      question.correctedSentence,
      ...question.options.map((option) => option.text)
    ].join(" ").toLowerCase();

    return inSet && matchesFilter && (!term || searchable.includes(term));
  });
}

function renderSetTabs() {
  const tabs = [
    { value: 0, label: "All 60" },
    ...Array.from({ length: 6 }, (_, index) => ({
      value: index + 1,
      label: `${index * 10 + 1}–${index * 10 + 10}`
    }))
  ];

  els.setTabs.innerHTML = tabs.map((tab) => `
    <button class="set-tab ${state.activeSet === tab.value ? "active" : ""}"
            data-set="${tab.value}" type="button">
      ${tab.label}
    </button>
  `).join("");
}

function optionClass(question, option) {
  const selected = state.answers[question.number];
  const classes = ["option"];
  if (selected === option.letter) classes.push("selected");

  if (state.checked || state.revealAll) {
    if (option.letter === question.answer) classes.push("correct-choice");
    if (selected === option.letter && selected !== question.answer) classes.push("wrong-choice");
  }
  return classes.join(" ");
}

function feedbackMarkup(question) {
  const selected = state.answers[question.number];
  const shouldShow = state.checked || state.revealAll;
  if (!shouldShow) return `<div class="feedback" hidden></div>`;

  let badge = `<span class="result-badge answer">Answer ${question.answer}</span>`;
  if (state.checked && selected) {
    badge = selected === question.answer
      ? `<span class="result-badge correct">Correct</span>`
      : `<span class="result-badge incorrect">Incorrect · Answer ${question.answer}</span>`;
  } else if (state.checked && !selected) {
    badge = `<span class="result-badge incorrect">Not answered · Answer ${question.answer}</span>`;
  }

  return `
    <div class="feedback">
      <div class="feedback-head">
        <strong>${question.answer}. ${escapeHtml(question.correction)}</strong>
        ${badge}
      </div>
      <p>${escapeHtml(question.explanation)}</p>
      <p class="corrected">✓ ${escapeHtml(question.correctedSentence)}</p>
    </div>
  `;
}

function renderQuestions() {
  const visible = getVisibleQuestions();

  els.container.innerHTML = visible.map((question, index) => {
    const selected = state.answers[question.number];
    const cardStatus = state.checked
      ? (selected === question.answer ? "correct" : "incorrect")
      : "";

    return `
      <article class="question-card ${cardStatus}" id="question-${question.number}" style="animation-delay:${Math.min(index * 22, 220)}ms">
        <div class="question-top">
          <div class="question-number" aria-hidden="true">${question.number}</div>
          <div>
            <p class="sentence"><span class="sr-only">Question ${question.number}. </span>${escapeHtml(question.sentence)}</p>
            <div class="options" role="radiogroup" aria-label="Question ${question.number} choices">
              ${question.options.map((option) => `
                <label class="${optionClass(question, option)}">
                  <input type="radio" name="question-${question.number}" value="${option.letter}"
                         ${selected === option.letter ? "checked" : ""}>
                  <span class="option-letter">${option.letter}</span>
                  <span>${escapeHtml(option.text)}</span>
                </label>
              `).join("")}
            </div>
            ${feedbackMarkup(question)}
          </div>
        </div>
      </article>
    `;
  }).join("");

  els.emptyState.hidden = visible.length > 0;
  updateProgress();
}

function updateProgress() {
  const answered = Object.keys(state.answers).length;
  const percent = (answered / QUESTIONS.length) * 100;
  els.progressText.textContent = `${answered} of ${QUESTIONS.length} answered`;
  els.answeredMini.textContent = `${answered}/${QUESTIONS.length} answered`;
  els.progressFill.style.width = `${percent}%`;

  if (state.checked) {
    const score = QUESTIONS.reduce((total, question) =>
      total + (state.answers[question.number] === question.answer ? 1 : 0), 0);
    const scorePercent = Math.round((score / QUESTIONS.length) * 100);
    els.scoreText.textContent = `Score: ${score}/${QUESTIONS.length} · ${scorePercent}%`;
  } else {
    els.scoreText.textContent = answered ? `${Math.round(percent)}% complete` : "Ready to begin";
  }
}

function renderAnswerKey() {
  els.answerKeyGrid.innerHTML = QUESTIONS.map((question) => `
    <article class="key-card">
      <strong>Q${question.number}: ${question.answer}</strong><br>
      <span>${escapeHtml(question.correction)}</span>
    </article>
  `).join("");
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(showToast.timeoutId);
  showToast.timeoutId = setTimeout(() => els.toast.classList.remove("show"), 2200);
}

function checkAnswers() {
  state.checked = true;
  state.revealAll = false;
  renderQuestions();
  const answered = Object.keys(state.answers).length;
  if (answered < QUESTIONS.length) {
    showToast(`Checked. ${QUESTIONS.length - answered} question(s) are still unanswered.`);
  } else {
    showToast("All answers checked.");
  }
  document.querySelector(".quiz-panel").scrollIntoView({ behavior: "smooth", block: "start" });
}

function toggleAnswerKey() {
  state.revealAll = !state.revealAll;
  els.answerKeySection.hidden = !state.revealAll;
  els.revealAllBtn.textContent = state.revealAll ? "Hide answer key" : "Show answer key";
  renderQuestions();

  if (state.revealAll) {
    renderAnswerKey();
    setTimeout(() => els.answerKeySection.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }
}

function resetQuiz() {
  const confirmed = window.confirm("Reset all 60 answers and start again?");
  if (!confirmed) return;

  state.answers = {};
  state.checked = false;
  state.revealAll = false;
  state.filter = "all";
  state.search = "";
  state.activeSet = 0;
  localStorage.removeItem(STORAGE_KEY);
  els.searchInput.value = "";
  els.answerKeySection.hidden = true;
  els.revealAllBtn.textContent = "Show answer key";

  document.querySelectorAll(".filter-btn").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === "all");
  });

  renderSetTabs();
  renderQuestions();
  showToast("Quiz reset.");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(THEME_KEY, theme);
  els.themeToggle.textContent = theme === "dark" ? "☀" : "◐";
  els.themeToggle.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
}

function adjustFont(delta) {
  const current = Number(localStorage.getItem(FONT_KEY) || 1);
  const next = Math.min(1.2, Math.max(.9, Number((current + delta).toFixed(2))));
  document.documentElement.style.setProperty("--font-scale", next);
  localStorage.setItem(FONT_KEY, next);
  showToast(`Text size: ${Math.round(next * 100)}%`);
}

els.container.addEventListener("change", (event) => {
  const input = event.target.closest('input[type="radio"]');
  if (!input) return;

  const questionNumber = Number(input.name.replace("question-", ""));
  state.answers[questionNumber] = input.value;
  state.checked = false;
  saveState();
  renderQuestions();
});

els.setTabs.addEventListener("click", (event) => {
  const button = event.target.closest("[data-set]");
  if (!button) return;
  state.activeSet = Number(button.dataset.set);
  renderSetTabs();
  renderQuestions();
  document.querySelector(".quiz-panel").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((item) =>
      item.classList.toggle("active", item === button));
    renderQuestions();
  });
});

els.searchInput.addEventListener("input", () => {
  state.search = els.searchInput.value;
  renderQuestions();
});

els.checkBtn.addEventListener("click", checkAnswers);
els.resetBtn.addEventListener("click", resetQuiz);
els.revealAllBtn.addEventListener("click", toggleAnswerKey);
els.printBtn.addEventListener("click", () => window.print());

els.themeToggle.addEventListener("click", () => {
  const current = document.documentElement.dataset.theme || "light";
  setTheme(current === "dark" ? "light" : "dark");
});

els.increaseFont.addEventListener("click", () => adjustFont(.05));
els.decreaseFont.addEventListener("click", () => adjustFont(-.05));

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
    event.preventDefault();
    checkAnswers();
  }
});

(function init() {
  loadState();

  const preferredTheme = localStorage.getItem(THEME_KEY) ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  setTheme(preferredTheme);

  const fontScale = Number(localStorage.getItem(FONT_KEY) || 1);
  document.documentElement.style.setProperty("--font-scale", fontScale);

  renderSetTabs();
  renderQuestions();
  renderAnswerKey();
})();
