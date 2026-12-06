export const FULL_BANK_BING = [
  {
    id: "QBING_1",
    topic: "NARRATIVE TEXT",
    passage: "The wind howled through the ancient pine trees of Whispering Valley, carrying the scent of damp earth and forgotten secrets. Elian clutched his grandfather's brass compass tightly as the thick fog swallowed the winding trail ahead.",
    q: "What is the primary mood established in the opening paragraph of the narrative?",
    opts: [
      "Tense and mysterious",
      "Joyful and celebratory",
      "Lighthearted and humorous",
      "Indifferent and monotonous"
    ],
    ans: 0,
    whyRight: "Words like 'howled', 'forgotten secrets', and 'thick fog swallowed' build a suspenseful, mysterious, and tense atmosphere.",
    wrongDiag: { 1: "There is no celebration or joy.", 2: "The atmosphere is dark and suspenseful, not funny.", 3: "The vivid sensory details show strong emotion, not indifference." }
  },
  {
    id: "QBING_2",
    topic: "NARRATIVE TEXT",
    passage: "Despite facing betrayal from his closest allies, King Alden chose to rebuild the kingdom's alliance through diplomacy rather than seeking vengeance. He understood that true strength lies in forgiveness.",
    q: "What moral value can be learned from King Alden's action?",
    opts: [
      "True leadership prioritizes reconciliation and peace over revenge.",
      "Betrayal must always be answered with immediate retaliation.",
      "Alliances are worthless when facing political crises.",
      "Kings should rule solely through fear and intimidation."
    ],
    ans: 0,
    whyRight: "The text highlights Alden's choice of diplomacy and forgiveness over vengeance, reflecting wisdom and reconciliation.",
    wrongDiag: { 1: "Alden explicitly rejected vengeance.", 2: "He rebuilt alliances, proving they matter.", 3: "He chose diplomacy and forgiveness instead of fear." }
  },
  {
    id: "QBING_3",
    topic: "GRAMMAR: CONDITIONALS",
    passage: "If the municipal government ____ strict zoning regulations last year, the severe flooding in the downtown commercial district could have been prevented.",
    q: "Choose the correct verb form to complete the third conditional sentence above:",
    opts: ["had implemented", "implemented", "would implement", "implements"],
    ans: 0,
    whyRight: "Third conditional structure for past unreal situations uses 'If + past perfect (had implemented)' followed by 'would have + past participle'.",
    wrongDiag: { 1: "Simple past is used for second conditionals.", 2: "'Would implement' belongs in the main clause of second conditionals.", 3: "Simple present is used for first conditionals." }
  },
  {
    id: "QBING_4",
    topic: "GRAMMAR: CONDITIONALS",
    passage: "If renewable energy adoption accelerates globally over the next decade, carbon emissions ____ significantly.",
    q: "Choose the correct verb form to complete the first conditional sentence above:",
    opts: ["will decrease", "decreased", "would decrease", "had decreased"],
    ans: 0,
    whyRight: "First conditional structure for real future possibilities uses 'If + present simple', followed by 'will + base verb (will decrease)'.",
    wrongDiag: { 1: "Simple past refers to hypothetical situations.", 2: "'Would decrease' is for second conditional.", 3: "Past perfect is for third conditional." }
  },
  {
    id: "QBING_5",
    topic: "REPORTED SPEECH",
    passage: "Direct Speech: The chief executive announced, 'We will launch the new eco-friendly product line in our Jakarta branch tomorrow.'",
    q: "Choose the correct reported speech version of the sentence above:",
    opts: [
      "The chief executive announced that they would launch the new eco-friendly product line in their Jakarta branch the following day.",
      "The chief executive announced that we will launch the new eco-friendly product line in our Jakarta branch tomorrow.",
      "The chief executive announced that they are launching the new product line in Jakarta tomorrow.",
      "The chief executive announced that they launch the product line next week."
    ],
    ans: 0,
    whyRight: "Pronouns shift ('We' to 'they', 'our' to 'their'), 'will' changes to 'would', and time marker 'tomorrow' changes to 'the following day'.",
    wrongDiag: { 1: "Tenses and time markers were not backshifted.", 2: "Tense and time markers remain in present/future.", 3: "Time marker 'next week' does not match 'tomorrow'." }
  },
  {
    id: "QBING_6",
    topic: "ANALYTICAL EXPOSITION",
    passage: "Plastic waste in oceans has reached catastrophic levels, choking marine ecosystems and contaminating the human food chain through microplastics. Therefore, single-use plastics must be banned nationwide immediately without exception.",
    q: "Based on its structure, the final sentence ('Therefore, single-use plastics must be banned...') functions as the...",
    opts: ["Recommendation / Reiteration", "Thesis statement", "Arguments supporting point", "Counter-argument"],
    ans: 0,
    whyRight: "The final statement restates the author's stance and calls for decisive action, which is characteristic of a reiteration or recommendation.",
    wrongDiag: { 1: "Thesis is introduced at the beginning of the text.", 2: "Arguments explain the causes of plastic pollution.", 3: "This is a concluding stance, not a counter-argument." }
  },
  {
    id: "QBING_7",
    topic: "DISCUSSION TEXT",
    passage: "While artificial intelligence automation boosts industrial productivity and precision, critics argue it triggers massive job displacement among blue-collar workers, necessitating strict regulatory oversight.",
    q: "What is the main issue discussed in the excerpt above?",
    opts: [
      "The balance between AI-driven industrial productivity and workforce job displacement",
      "The complete abolition of manufacturing technology in modern factories",
      "The superiority of manual labor over automated robotics",
      "The elimination of taxes for tech corporations"
    ],
    ans: 0,
    whyRight: "The text weighs both the positive ('boosts productivity') and negative ('job displacement') aspects of AI automation.",
    wrongDiag: { 1: "It does not advocate for abolishing technology.", 2: "It discusses cooperation/trade-offs, not manual superiority.", 3: "Taxation is not mentioned." }
  },
  {
    id: "QBING_8",
    topic: "JOB APPLICATION LETTER",
    passage: "Dear Hiring Manager,\\n\\nWith reference to your advertisement in The Jakarta Post on November 15, 2026, I am writing to express my enthusiastic interest in the Junior Data Analyst position at your esteemed firm.",
    q: "What does the excerpt represent in a standard job application letter?",
    opts: [
      "The opening paragraph stating the source of vacancy information and the position applied for",
      "The closing statement requesting an immediate interview schedule",
      "The applicant's detailed educational background and GPA",
      "The salary negotiation proposal for the position"
    ],
    ans: 0,
    whyRight: "The opening paragraph explicitly cites where the job ad was found and the specific role being applied for.",
    wrongDiag: { 1: "Closing statements appear at the end of the letter.", 2: "Educational background is placed in the body or resume attachment.", 3: "Salary is rarely negotiated in the opening line." }
  },
  {
    id: "QBING_9",
    topic: "NEWS ITEM",
    passage: "BANDUNG — Heavy torrential rains triggered a sudden flash flood in several districts of Bandung on Sunday evening, inundating residential neighborhoods and disrupting major commuter rail lines.",
    q: "What is the primary function of the excerpt above in a News Item text structure?",
    opts: [
      "Newsworthy event (Main event summary)",
      "Background events (Detailed historical context)",
      "Source quote or eyewitness testimony",
      "Editor's personal commentary"
    ],
    ans: 0,
    whyRight: "The opening paragraph summarizes the core event (flash flood in Bandung caused by heavy rain), serving as the main newsworthy event.",
    wrongDiag: { 1: "Background events elaborate on prior conditions.", 2: "Source quotes usually follow in subsequent paragraphs.", 3: "News items present objective reports, not personal commentary." }
  },
  {
    id: "QBING_10",
    topic: "FIGURATIVE LANGUAGE",
    passage: "The old library books whispered ancient tales of wisdom whenever Nadia turned their delicate, yellowed pages.",
    q: "Identify the figure of speech used in the sentence above:",
    opts: ["Personification", "Hyperbole", "Simile", "Oxymoron"],
    ans: 0,
    whyRight: "Personification gives human traits ('whispered ancient tales') to inanimate objects ('old library books').",
    wrongDiag: { 1: "Hyperbole exaggerates beyond belief.", 2: "Simile compares using 'like' or 'as'.", 3: "Oxymoron combines contradictory terms." }
  }
];
