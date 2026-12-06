export const FULL_BANK_BING = [
  // ==========================================
  // PART 1: EASY QUESTIONS (70 ITEMS)
  // ==========================================
  {
    id: "QBING_E01",
    topic: "NARRATIVE TEXT",
    passage: "Long ago, in a secluded village nestled deep within the emerald mountains, lived a humble weaver named Kaelen. Every day, he spun silk threads infused with glowing pigments of twilight.",
    q: "What is the primary function of the opening paragraph in a narrative text?",
    opts: [
      "To introduce the characters, setting, and time of the story (Orientation)",
      "To present a major moral dilemma and resolve the central conflict",
      "To provide statistical data regarding weaving production in ancient times",
      "To argue against the industrialization of traditional handicrafts"
    ],
    ans: 0,
    whyRight: "The opening paragraph serves as the orientation, introducing characters, time, and setting.",
    wrongDiag: { 1: "Resolving conflict occurs in the resolution, not the opening.", 2: "Statistical data belongs to reports.", 3: "Argumentation belongs to exposition." }
  },
  {
    id: "QBING_E02",
    topic: "SENSORY DETAIL",
    passage: "The damp morning air carried the sharp fragrance of crushed pine needles, mingling with the low, distant rumble of a cascading waterfall.",
    q: "Which sensory detail is most prominently emphasized in the passage?",
    opts: [
      "Olfactory and auditory details (smell and sound)",
      "Gustatory and tactile details (taste and touch)",
      "Visual and statistical details (sight and data)",
      "Kinesthetic and chronological details (movement and time)"
    ],
    ans: 0,
    whyRight: "Fragrance relates to smell (olfactory) and rumble relates to sound (auditory).",
    wrongDiag: { 1: "No taste or physical touch is described.", 2: "No statistics are presented.", 3: "Time and movement are not the primary sensory focus." }
  },
  {
    id: "QBING_E03",
    topic: "GRAMMAR AND ADVERBS",
    passage: "Silently and cautiously, the investigator crept across the creaking wooden floorboards to inspect the open window.",
    q: "What grammatical role do the words 'Silently' and 'cautiously' play in the sentence?",
    opts: [
      "They function as adverbs of manner, describing how the action was performed",
      "They function as adjectives modifying the noun 'investigator'",
      "They function as conjunctions linking two independent clauses",
      "They function as temporal markers indicating when the event took place"
    ],
    ans: 0,
    whyRight: "Adverbs of manner explain how an action is carried out.",
    wrongDiag: { 1: "Adjectives modify nouns; these modify the verb 'crept'.", 2: "They do not link clauses.", 3: "They describe manner, not time." }
  },
  {
    id: "QBING_E04",
    topic: "CONDITIONAL SENTENCES",
    passage: "Had the research team calibrated the spectrometer prior to the experiment, they would have detected the anomalous isotope signature.",
    q: "What type of conditional structure is used here, and what is its implied factual meaning?",
    opts: [
      "Inverted Conditional Type 3, implying they did not calibrate it and missed the signature",
      "Conditional Type 1, implying a high probability of future scientific discovery",
      "Conditional Type 2, indicating an ongoing present inability to measure isotopes",
      "Zero Conditional, stating an invariable law of chemical reactions"
    ],
    ans: 0,
    whyRight: "Inverted Type 3 conditional expresses a past unreal condition and its past unreal result.",
    wrongDiag: { 1: "Type 1 deals with real future possibilities.", 2: "Type 2 refers to present hypothetical states.", 3: "Zero conditional states universal facts." }
  },
  {
    id: "QBING_E05",
    topic: "REPORT TEXT",
    passage: "Photosynthesis is the biochemical pathway by which phototrophs convert light energy into chemical energy. Oxygen is liberated as a primary byproduct.",
    q: "Which linguistic feature is most characteristic of scientific report texts in this passage?",
    opts: [
      "The extensive use of technical nomenclature and timeless present tense verbs",
      "The heavy reliance on subjective emotional anecdotes and suspenseful plotting",
      "The presence of direct character dialogue and first-person pronouns",
      "The use of past continuous tense to describe historical legends"
    ],
    ans: 0,
    whyRight: "Scientific reports utilize technical vocabulary and timeless present tense to state universal facts.",
    wrongDiag: { 1: "Emotional anecdotes belong to recounts.", 2: "First-person pronouns belong to narratives.", 3: "Past continuous describes ongoing past actions." }
  },
  {
    id: "QBING_E06",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of artificial intelligence in education argue that personalized algorithms maximize student engagement. Conversely, detractors contend that excessive screen time degrades human mentorship.",
    q: "What transitional function do words like 'Conversely' serve in a discussion text?",
    opts: [
      "To signal a strong contrast or opposition between arguments",
      "To summarize numerical data chronologically",
      "To introduce a direct supporting example",
      "To indicate a concluding personal opinion"
    ],
    ans: 0,
    whyRight: "Words like 'Conversely' signal contrast between differing viewpoints in a discussion.",
    wrongDiag: { 1: "Chronological summary requires temporal markers.", 2: "Supporting examples use 'for instance'.", 3: "Conclusions use 'in conclusion'." }
  },
  {
    id: "QBING_E07",
    topic: "HORTATORY EXPOSITION",
    passage: "It is imperative that municipal governments restrict heavy commercial trucks from residential zones during peak commuting hours. Lives are needlessly endangered daily.",
    q: "Which modal construction establishes the strong recommendation characteristic of hortatory exposition?",
    opts: [
      "The mandatory modal construction 'It is imperative that ... restrict'",
      "The past conditional structure 'might have restricted'",
      "The interrogative inquiry 'Should trucks be allowed?'",
      "The passive descriptive observation 'Trucks were parked'"
    ],
    ans: 0,
    whyRight: "'It is imperative that' acts as a strong deontic modal expression demanding action.",
    wrongDiag: { 1: "Past conditional expresses counterfactuals.", 2: "Interrogatives ask questions.", 3: "Passive observations state facts." }
  },
  {
    id: "QBING_E08",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The proliferation of unverified digital information undermines democratic deliberation. When algorithms prioritize sensationalism over verified reporting, public discourse devolves into polarization.",
    q: "How does the second sentence function relative to the first in this analytical exposition?",
    opts: [
      "It provides the logical causal mechanism explaining how the thesis assertion occurs",
      "It contradicts the premise established in the opening thesis statement",
      "It offers an unrelated humorous anecdote about social media influencers",
      "It lists chronological dates for the invention of printing presses"
    ],
    ans: 0,
    whyRight: "The second sentence explains the 'why' and 'how' supporting the opening thesis.",
    wrongDiag: { 1: "It supports rather than contradicts.", 2: "It is a serious sociological argument.", 3: "Printing press history is irrelevant." }
  },
  {
    id: "QBING_E09",
    topic: "REVIEW TEXT",
    passage: "While the cinematography achieves breathtaking visual grandeur, the convoluted script ultimately collapses under the weight of unresolved subplots.",
    q: "What balanced evaluative technique is demonstrated by the reviewer in this excerpt?",
    opts: [
      "Acknowledging positive artistic merits before highlighting critical flaws",
      "Dismissing the entire film without providing any specific criteria",
      "Focusing exclusively on the actor's personal biography outside of the film",
      "Translating the script word-for-word into an alternate language"
    ],
    ans: 0,
    whyRight: "Balanced reviews evaluate both strengths and weaknesses objectively.",
    wrongDiag: { 1: "Dismissing without criteria is subjective bias.", 2: "Personal biographies are separate.", 3: "Translation is not evaluative review." }
  },
  {
    id: "QBING_E10",
    topic: "JOB APPLICATION LETTER",
    passage: "Having successfully managed multi-channel digital campaigns for three consecutive years at Apex Media, I am confident in my ability to elevate your brand's market presence.",
    q: "What is the strategic purpose of this opening sentence in a professional cover letter?",
    opts: [
      "To highlight relevant professional qualifications and establish immediate value",
      "To inquire about vacation policies and salary negotiations before applying",
      "To complain about previous management practices at a former workplace",
      "To ask the hiring manager for personal book recommendations"
    ],
    ans: 0,
    whyRight: "Highlighting past accomplishments proves competency and adds immediate value.",
    wrongDiag: { 1: "Vacation policies are discussed after offers.", 2: "Complaining is unprofessional.", 3: "Book recommendations are irrelevant." }
  },
  {
    id: "QBING_E11",
    topic: "NEWS ITEM TEXT",
    passage: "According to precinct commander Chief Inspector Harsono, the suspect surrendered voluntarily after negotiators established contact via telephone early Wednesday.",
    q: "In the structure of a news item text, what specific role do attributed statements from officials play?",
    opts: [
      "They serve as reliable sources supporting the background and credibility of the report",
      "They function as fictional dialogue advancing a mystery novel plot",
      "They provide subjective poetic imagery for an analytical essay",
      "They act as imperative commands directing the reader's personal behavior"
    ],
    ans: 0,
    whyRight: "Attributed quotes from authoritative figures provide factual backing and sources.",
    wrongDiag: { 1: "Fictional dialogue belongs to literature.", 2: "Poetic imagery belongs to poetry.", 3: "Imperative commands belong to instructions." }
  },
  {
    id: "QBING_E12",
    topic: "CAPTION TEXT",
    passage: "Volunteers from the Green Earth Initiative planting mangrove saplings along the erosion-prone coastline of Muara Gembong. [A. Rachman / Antara Photos]",
    q: "How does this caption complement the accompanying photograph effectively?",
    opts: [
      "It identifies the actors, activity, location, and photo credit without redundant guessing",
      "It provides a fictional commentary about sea monsters",
      "It lists unrelated meteorological data for the Sahara desert",
      "It offers instructions on how to bake a chocolate cake"
    ],
    ans: 0,
    whyRight: "Effective captions provide who, what, where, and attribution cleanly.",
    wrongDiag: { 1: "Sea monsters are irrelevant.", 2: "Sahara data has no connection.", 3: "Baking instructions are out of context." }
  },
  {
    id: "QBING_E13",
    topic: "OFFERING HELP SERVICES",
    passage: "You look overwhelmed with those heavy archive boxes. Shall I carry them up to the third-floor office for you?",
    q: "Which expression is most appropriate for accepting the offer politely?",
    opts: [
      "Thank you so much, that would be an enormous help to me.",
      "No, do it yourself because I am too tired to care.",
      "Why would you ever suggest such an unnecessary task?",
      "I refuse to accept any assistance from anyone."
    ],
    ans: 0,
    whyRight: "Polite acceptance expresses gratitude and acknowledges the helpful gesture.",
    wrongDiag: { 1: "Telling someone to do it themselves is rude.", 2: "Questioning necessity rudely rejects help.", 3: "Refusing aggressively violates etiquette." }
  },
  {
    id: "QBING_E14",
    topic: "VOCABULARY SYNONYM ANTONYM",
    passage: "The delegates reached a tentative agreement pending final budgetary approval from the board of directors.",
    q: "Which word is an exact antonym for the word 'tentative' as used in this context?",
    opts: [
      "Definitive or conclusive",
      "Uncertain or hesitant",
      "Temporary or provisional",
      "Ambiguous or vague"
    ],
    ans: 0,
    whyRight: "'Tentative' means provisional or not fully finalized; its antonym is definitive or conclusive.",
    wrongDiag: { 1: "Uncertain is a synonym.", 2: "Temporary is a synonym.", 3: "Ambiguous shares similar meaning." }
  },
  {
    id: "QBING_E15",
    topic: "PERSONIFICATION",
    passage: "The ancient oak tree stretched its gnarled fingers across the misty path, whispering secrets to the midnight wind.",
    q: "Which figurative device is prominently demonstrated in the sentence?",
    opts: [
      "Personification, attributing human characteristics to non-human elements",
      "Hyperbole, using extreme exaggeration to emphasize size",
      "Simile, making a direct comparison using 'like' or 'as'",
      "Irony, stating the exact opposite of what is intended"
    ],
    ans: 0,
    whyRight: "Personification gives human traits to inanimate objects or nature.",
    wrongDiag: { 1: "Hyperbole involves exaggeration.", 2: "Simile requires 'like' or 'as'.", 3: "Irony involves contradiction." }
  },
  {
    id: "QBING_E16",
    topic: "IDENTIFYING FEELINGS",
    passage: "Clutching the tattered letter to her chest, Clara stared at the empty platform, a suffocating lump rising in her throat as the train whistle faded.",
    q: "What emotional state or mood is best conveyed through Clara's actions?",
    opts: [
      "Deep sorrow, loneliness, and despair",
      "Extreme excitement and joyous anticipation",
      "Aggression and fierce competitive anger",
      "Complete indifference and apathy"
    ],
    ans: 0,
    whyRight: "Clutching a tattered letter with a lump in her throat signifies sorrow and heartbreak.",
    wrongDiag: { 1: "Excitement involves smiling or eager movement.", 2: "Anger requires confrontational behavior.", 3: "Indifference implies lack of emotion." }
  },
  {
    id: "QBING_E17",
    topic: "NARRATIVE TEXT",
    passage: "Long ago, in a secluded village nestled deep within the emerald mountains, lived a humble weaver named Kaelen. Every day, he spun silk threads infused with glowing pigments of twilight.",
    q: "What is the primary function of the opening paragraph in a narrative text?",
    opts: [
      "To introduce the characters, setting, and time of the story (Orientation)",
      "To present a major moral dilemma and resolve the central conflict",
      "To provide statistical data regarding weaving production in ancient times",
      "To argue against the industrialization of traditional handicrafts"
    ],
    ans: 0,
    whyRight: "The opening paragraph serves as the orientation, introducing characters, time, and setting.",
    wrongDiag: { 1: "Resolving conflict occurs in the resolution, not the opening.", 2: "Statistical data belongs to reports.", 3: "Argumentation belongs to exposition." }
  },
  {
    id: "QBING_E18",
    topic: "SENSORY DETAIL",
    passage: "The damp morning air carried the sharp fragrance of crushed pine needles, mingling with the low, distant rumble of a cascading waterfall.",
    q: "Which sensory detail is most prominently emphasized in the passage?",
    opts: [
      "Olfactory and auditory details (smell and sound)",
      "Gustatory and tactile details (taste and touch)",
      "Visual and statistical details (sight and data)",
      "Kinesthetic and chronological details (movement and time)"
    ],
    ans: 0,
    whyRight: "Fragrance relates to smell (olfactory) and rumble relates to sound (auditory).",
    wrongDiag: { 1: "No taste or physical touch is described.", 2: "No statistics are presented.", 3: "Time and movement are not the primary sensory focus." }
  },
  {
    id: "QBING_E19",
    topic: "GRAMMAR AND ADVERBS",
    passage: "Silently and cautiously, the investigator crept across the creaking wooden floorboards to inspect the open window.",
    q: "What grammatical role do the words 'Silently' and 'cautiously' play in the sentence?",
    opts: [
      "They function as adverbs of manner, describing how the action was performed",
      "They function as adjectives modifying the noun 'investigator'",
      "They function as conjunctions linking two independent clauses",
      "They function as temporal markers indicating when the event took place"
    ],
    ans: 0,
    whyRight: "Adverbs of manner explain how an action is carried out.",
    wrongDiag: { 1: "Adjectives modify nouns; these modify the verb 'crept'.", 2: "They do not link clauses.", 3: "They describe manner, not time." }
  },
  {
    id: "QBING_E20",
    topic: "CONDITIONAL SENTENCES",
    passage: "Had the research team calibrated the spectrometer prior to the experiment, they would have detected the anomalous isotope signature.",
    q: "What type of conditional structure is used here, and what is its implied factual meaning?",
    opts: [
      "Inverted Conditional Type 3, implying they did not calibrate it and missed the signature",
      "Conditional Type 1, implying a high probability of future scientific discovery",
      "Conditional Type 2, indicating an ongoing present inability to measure isotopes",
      "Zero Conditional, stating an invariable law of chemical reactions"
    ],
    ans: 0,
    whyRight: "Inverted Type 3 conditional expresses a past unreal condition and its past unreal result.",
    wrongDiag: { 1: "Type 1 deals with real future possibilities.", 2: "Type 2 refers to present hypothetical states.", 3: "Zero conditional states universal facts." }
  },
  {
    id: "QBING_E21",
    topic: "REPORT TEXT",
    passage: "Photosynthesis is the biochemical pathway by which phototrophs convert light energy into chemical energy. Oxygen is liberated as a primary byproduct.",
    q: "Which linguistic feature is most characteristic of scientific report texts in this passage?",
    opts: [
      "The extensive use of technical nomenclature and timeless present tense verbs",
      "The heavy reliance on subjective emotional anecdotes and suspenseful plotting",
      "The presence of direct character dialogue and first-person pronouns",
      "The use of past continuous tense to describe historical legends"
    ],
    ans: 0,
    whyRight: "Scientific reports utilize technical vocabulary and timeless present tense to state universal facts.",
    wrongDiag: { 1: "Emotional anecdotes belong to recounts.", 2: "First-person pronouns belong to narratives.", 3: "Past continuous describes ongoing past actions." }
  },
  {
    id: "QBING_E22",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of artificial intelligence in education argue that personalized algorithms maximize student engagement. Conversely, detractors contend that excessive screen time degrades human mentorship.",
    q: "What transitional function do words like 'Conversely' serve in a discussion text?",
    opts: [
      "To signal a strong contrast or opposition between arguments",
      "To summarize numerical data chronologically",
      "To introduce a direct supporting example",
      "To indicate a concluding personal opinion"
    ],
    ans: 0,
    whyRight: "Words like 'Conversely' signal contrast between differing viewpoints in a discussion.",
    wrongDiag: { 1: "Chronological summary requires temporal markers.", 2: "Supporting examples use 'for instance'.", 3: "Conclusions use 'in conclusion'." }
  },
  {
    id: "QBING_E23",
    topic: "HORTATORY EXPOSITION",
    passage: "It is imperative that municipal governments restrict heavy commercial trucks from residential zones during peak commuting hours. Lives are needlessly endangered daily.",
    q: "Which modal construction establishes the strong recommendation characteristic of hortatory exposition?",
    opts: [
      "The mandatory modal construction 'It is imperative that ... restrict'",
      "The past conditional structure 'might have restricted'",
      "The interrogative inquiry 'Should trucks be allowed?'",
      "The passive descriptive observation 'Trucks were parked'"
    ],
    ans: 0,
    whyRight: "'It is imperative that' acts as a strong deontic modal expression demanding action.",
    wrongDiag: { 1: "Past conditional expresses counterfactuals.", 2: "Interrogatives ask questions.", 3: "Passive observations state facts." }
  },
  {
    id: "QBING_E24",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The proliferation of unverified digital information undermines democratic deliberation. When algorithms prioritize sensationalism over verified reporting, public discourse devolves into polarization.",
    q: "How does the second sentence function relative to the first in this analytical exposition?",
    opts: [
      "It provides the logical causal mechanism explaining how the thesis assertion occurs",
      "It contradicts the premise established in the opening thesis statement",
      "It offers an unrelated humorous anecdote about social media influencers",
      "It lists chronological dates for the invention of printing presses"
    ],
    ans: 0,
    whyRight: "The second sentence explains the 'why' and 'how' supporting the opening thesis.",
    wrongDiag: { 1: "It supports rather than contradicts.", 2: "It is a serious sociological argument.", 3: "Printing press history is irrelevant." }
  },
  {
    id: "QBING_E25",
    topic: "REVIEW TEXT",
    passage: "While the cinematography achieves breathtaking visual grandeur, the convoluted script ultimately collapses under the weight of unresolved subplots.",
    q: "What balanced evaluative technique is demonstrated by the reviewer in this excerpt?",
    opts: [
      "Acknowledging positive artistic merits before highlighting critical flaws",
      "Dismissing the entire film without providing any specific criteria",
      "Focusing exclusively on the actor's personal biography outside of the film",
      "Translating the script word-for-word into an alternate language"
    ],
    ans: 0,
    whyRight: "Balanced reviews evaluate both strengths and weaknesses objectively.",
    wrongDiag: { 1: "Dismissing without criteria is subjective bias.", 2: "Personal biographies are separate.", 3: "Translation is not evaluative review." }
  },
  {
    id: "QBING_E26",
    topic: "JOB APPLICATION LETTER",
    passage: "Having successfully managed multi-channel digital campaigns for three consecutive years at Apex Media, I am confident in my ability to elevate your brand's market presence.",
    q: "What is the strategic purpose of this opening sentence in a professional cover letter?",
    opts: [
      "To highlight relevant professional qualifications and establish immediate value",
      "To inquire about vacation policies and salary negotiations before applying",
      "To complain about previous management practices at a former workplace",
      "To ask the hiring manager for personal book recommendations"
    ],
    ans: 0,
    whyRight: "Highlighting past accomplishments proves competency and adds immediate value.",
    wrongDiag: { 1: "Vacation policies are discussed after offers.", 2: "Complaining is unprofessional.", 3: "Book recommendations are irrelevant." }
  },
  {
    id: "QBING_E27",
    topic: "NEWS ITEM TEXT",
    passage: "According to precinct commander Chief Inspector Harsono, the suspect surrendered voluntarily after negotiators established contact via telephone early Wednesday.",
    q: "In the structure of a news item text, what specific role do attributed statements from officials play?",
    opts: [
      "They serve as reliable sources supporting the background and credibility of the report",
      "They function as fictional dialogue advancing a mystery novel plot",
      "They provide subjective poetic imagery for an analytical essay",
      "They act as imperative commands directing the reader's personal behavior"
    ],
    ans: 0,
    whyRight: "Attributed quotes from authoritative figures provide factual backing and sources.",
    wrongDiag: { 1: "Fictional dialogue belongs to literature.", 2: "Poetic imagery belongs to poetry.", 3: "Imperative commands belong to instructions." }
  },
  {
    id: "QBING_E28",
    topic: "CAPTION TEXT",
    passage: "Volunteers from the Green Earth Initiative planting mangrove saplings along the erosion-prone coastline of Muara Gembong. [A. Rachman / Antara Photos]",
    q: "How does this caption complement the accompanying photograph effectively?",
    opts: [
      "It identifies the actors, activity, location, and photo credit without redundant guessing",
      "It provides a fictional commentary about sea monsters",
      "It lists unrelated meteorological data for the Sahara desert",
      "It offers instructions on how to bake a chocolate cake"
    ],
    ans: 0,
    whyRight: "Effective captions provide who, what, where, and attribution cleanly.",
    wrongDiag: { 1: "Sea monsters are irrelevant.", 2: "Sahara data has no connection.", 3: "Baking instructions are out of context." }
  },
  {
    id: "QBING_E29",
    topic: "OFFERING HELP SERVICES",
    passage: "You look overwhelmed with those heavy archive boxes. Shall I carry them up to the third-floor office for you?",
    q: "Which expression is most appropriate for accepting the offer politely?",
    opts: [
      "Thank you so much, that would be an enormous help to me.",
      "No, do it yourself because I am too tired to care.",
      "Why would you ever suggest such an unnecessary task?",
      "I refuse to accept any assistance from anyone."
    ],
    ans: 0,
    whyRight: "Polite acceptance expresses gratitude and acknowledges the helpful gesture.",
    wrongDiag: { 1: "Telling someone to do it themselves is rude.", 2: "Questioning necessity rudely rejects help.", 3: "Refusing aggressively violates etiquette." }
  },
  {
    id: "QBING_E30",
    topic: "VOCABULARY SYNONYM ANTONYM",
    passage: "The delegates reached a tentative agreement pending final budgetary approval from the board of directors.",
    q: "Which word is an exact antonym for the word 'tentative' as used in this context?",
    opts: [
      "Definitive or conclusive",
      "Uncertain or hesitant",
      "Temporary or provisional",
      "Ambiguous or vague"
    ],
    ans: 0,
    whyRight: "'Tentative' means provisional or not fully finalized; its antonym is definitive or conclusive.",
    wrongDiag: { 1: "Uncertain is a synonym.", 2: "Temporary is a synonym.", 3: "Ambiguous shares similar meaning." }
  },
  {
    id: "QBING_E31",
    topic: "PERSONIFICATION",
    passage: "The ancient oak tree stretched its gnarled fingers across the misty path, whispering secrets to the midnight wind.",
    q: "Which figurative device is prominently demonstrated in the sentence?",
    opts: [
      "Personification, attributing human characteristics to non-human elements",
      "Hyperbole, using extreme exaggeration to emphasize size",
      "Simile, making a direct comparison using 'like' or 'as'",
      "Irony, stating the exact opposite of what is intended"
    ],
    ans: 0,
    whyRight: "Personification gives human traits to inanimate objects or nature.",
    wrongDiag: { 1: "Hyperbole involves exaggeration.", 2: "Simile requires 'like' or 'as'.", 3: "Irony involves contradiction." }
  },
  {
    id: "QBING_E32",
    topic: "IDENTIFYING FEELINGS",
    passage: "Clutching the tattered letter to her chest, Clara stared at the empty platform, a suffocating lump rising in her throat as the train whistle faded.",
    q: "What emotional state or mood is best conveyed through Clara's actions?",
    opts: [
      "Deep sorrow, loneliness, and despair",
      "Extreme excitement and joyous anticipation",
      "Aggression and fierce competitive anger",
      "Complete indifference and apathy"
    ],
    ans: 0,
    whyRight: "Clutching a tattered letter with a lump in her throat signifies sorrow and heartbreak.",
    wrongDiag: { 1: "Excitement involves smiling or eager movement.", 2: "Anger requires confrontational behavior.", 3: "Indifference implies lack of emotion." }
  },
  {
    id: "QBING_E33",
    topic: "NARRATIVE TEXT",
    passage: "Long ago, in a secluded village nestled deep within the emerald mountains, lived a humble weaver named Kaelen. Every day, he spun silk threads infused with glowing pigments of twilight.",
    q: "What is the primary function of the opening paragraph in a narrative text?",
    opts: [
      "To introduce the characters, setting, and time of the story (Orientation)",
      "To present a major moral dilemma and resolve the central conflict",
      "To provide statistical data regarding weaving production in ancient times",
      "To argue against the industrialization of traditional handicrafts"
    ],
    ans: 0,
    whyRight: "The opening paragraph serves as the orientation, introducing characters, time, and setting.",
    wrongDiag: { 1: "Resolving conflict occurs in the resolution, not the opening.", 2: "Statistical data belongs to reports.", 3: "Argumentation belongs to exposition." }
  },
  {
    id: "QBING_E34",
    topic: "SENSORY DETAIL",
    passage: "The damp morning air carried the sharp fragrance of crushed pine needles, mingling with the low, distant rumble of a cascading waterfall.",
    q: "Which sensory detail is most prominently emphasized in the passage?",
    opts: [
      "Olfactory and auditory details (smell and sound)",
      "Gustatory and tactile details (taste and touch)",
      "Visual and statistical details (sight and data)",
      "Kinesthetic and chronological details (movement and time)"
    ],
    ans: 0,
    whyRight: "Fragrance relates to smell (olfactory) and rumble relates to sound (auditory).",
    wrongDiag: { 1: "No taste or physical touch is described.", 2: "No statistics are presented.", 3: "Time and movement are not the primary sensory focus." }
  },
  {
    id: "QBING_E35",
    topic: "GRAMMAR AND ADVERBS",
    passage: "Silently and cautiously, the investigator crept across the creaking wooden floorboards to inspect the open window.",
    q: "What grammatical role do the words 'Silently' and 'cautiously' play in the sentence?",
    opts: [
      "They function as adverbs of manner, describing how the action was performed",
      "They function as adjectives modifying the noun 'investigator'",
      "They function as conjunctions linking two independent clauses",
      "They function as temporal markers indicating when the event took place"
    ],
    ans: 0,
    whyRight: "Adverbs of manner explain how an action is carried out.",
    wrongDiag: { 1: "Adjectives modify nouns; these modify the verb 'crept'.", 2: "They do not link clauses.", 3: "They describe manner, not time." }
  },
  {
    id: "QBING_E36",
    topic: "CONDITIONAL SENTENCES",
    passage: "Had the research team calibrated the spectrometer prior to the experiment, they would have detected the anomalous isotope signature.",
    q: "What type of conditional structure is used here, and what is its implied factual meaning?",
    opts: [
      "Inverted Conditional Type 3, implying they did not calibrate it and missed the signature",
      "Conditional Type 1, implying a high probability of future scientific discovery",
      "Conditional Type 2, indicating an ongoing present inability to measure isotopes",
      "Zero Conditional, stating an invariable law of chemical reactions"
    ],
    ans: 0,
    whyRight: "Inverted Type 3 conditional expresses a past unreal condition and its past unreal result.",
    wrongDiag: { 1: "Type 1 deals with real future possibilities.", 2: "Type 2 refers to present hypothetical states.", 3: "Zero conditional states universal facts." }
  },
  {
    id: "QBING_E37",
    topic: "REPORT TEXT",
    passage: "Photosynthesis is the biochemical pathway by which phototrophs convert light energy into chemical energy. Oxygen is liberated as a primary byproduct.",
    q: "Which linguistic feature is most characteristic of scientific report texts in this passage?",
    opts: [
      "The extensive use of technical nomenclature and timeless present tense verbs",
      "The heavy reliance on subjective emotional anecdotes and suspenseful plotting",
      "The presence of direct character dialogue and first-person pronouns",
      "The use of past continuous tense to describe historical legends"
    ],
    ans: 0,
    whyRight: "Scientific reports utilize technical vocabulary and timeless present tense to state universal facts.",
    wrongDiag: { 1: "Emotional anecdotes belong to recounts.", 2: "First-person pronouns belong to narratives.", 3: "Past continuous describes ongoing past actions." }
  },
  {
    id: "QBING_E38",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of artificial intelligence in education argue that personalized algorithms maximize student engagement. Conversely, detractors contend that excessive screen time degrades human mentorship.",
    q: "What transitional function do words like 'Conversely' serve in a discussion text?",
    opts: [
      "To signal a strong contrast or opposition between arguments",
      "To summarize numerical data chronologically",
      "To introduce a direct supporting example",
      "To indicate a concluding personal opinion"
    ],
    ans: 0,
    whyRight: "Words like 'Conversely' signal contrast between differing viewpoints in a discussion.",
    wrongDiag: { 1: "Chronological summary requires temporal markers.", 2: "Supporting examples use 'for instance'.", 3: "Conclusions use 'in conclusion'." }
  },
  {
    id: "QBING_E39",
    topic: "HORTATORY EXPOSITION",
    passage: "It is imperative that municipal governments restrict heavy commercial trucks from residential zones during peak commuting hours. Lives are needlessly endangered daily.",
    q: "Which modal construction establishes the strong recommendation characteristic of hortatory exposition?",
    opts: [
      "The mandatory modal construction 'It is imperative that ... restrict'",
      "The past conditional structure 'might have restricted'",
      "The interrogative inquiry 'Should trucks be allowed?'",
      "The passive descriptive observation 'Trucks were parked'"
    ],
    ans: 0,
    whyRight: "'It is imperative that' acts as a strong deontic modal expression demanding action.",
    wrongDiag: { 1: "Past conditional expresses counterfactuals.", 2: "Interrogatives ask questions.", 3: "Passive observations state facts." }
  },
  {
    id: "QBING_E40",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The proliferation of unverified digital information undermines democratic deliberation. When algorithms prioritize sensationalism over verified reporting, public discourse devolves into polarization.",
    q: "How does the second sentence function relative to the first in this analytical exposition?",
    opts: [
      "It provides the logical causal mechanism explaining how the thesis assertion occurs",
      "It contradicts the premise established in the opening thesis statement",
      "It offers an unrelated humorous anecdote about social media influencers",
      "It lists chronological dates for the invention of printing presses"
    ],
    ans: 0,
    whyRight: "The second sentence explains the 'why' and 'how' supporting the opening thesis.",
    wrongDiag: { 1: "It supports rather than contradicts.", 2: "It is a serious sociological argument.", 3: "Printing press history is irrelevant." }
  },
  {
    id: "QBING_E41",
    topic: "REVIEW TEXT",
    passage: "While the cinematography achieves breathtaking visual grandeur, the convoluted script ultimately collapses under the weight of unresolved subplots.",
    q: "What balanced evaluative technique is demonstrated by the reviewer in this excerpt?",
    opts: [
      "Acknowledging positive artistic merits before highlighting critical flaws",
      "Dismissing the entire film without providing any specific criteria",
      "Focusing exclusively on the actor's personal biography outside of the film",
      "Translating the script word-for-word into an alternate language"
    ],
    ans: 0,
    whyRight: "Balanced reviews evaluate both strengths and weaknesses objectively.",
    wrongDiag: { 1: "Dismissing without criteria is subjective bias.", 2: "Personal biographies are separate.", 3: "Translation is not evaluative review." }
  },
  {
    id: "QBING_E42",
    topic: "JOB APPLICATION LETTER",
    passage: "Having successfully managed multi-channel digital campaigns for three consecutive years at Apex Media, I am confident in my ability to elevate your brand's market presence.",
    q: "What is the strategic purpose of this opening sentence in a professional cover letter?",
    opts: [
      "To highlight relevant professional qualifications and establish immediate value",
      "To inquire about vacation policies and salary negotiations before applying",
      "To complain about previous management practices at a former workplace",
      "To ask the hiring manager for personal book recommendations"
    ],
    ans: 0,
    whyRight: "Highlighting past accomplishments proves competency and adds immediate value.",
    wrongDiag: { 1: "Vacation policies are discussed after offers.", 2: "Complaining is unprofessional.", 3: "Book recommendations are irrelevant." }
  },
  {
    id: "QBING_E43",
    topic: "NEWS ITEM TEXT",
    passage: "According to precinct commander Chief Inspector Harsono, the suspect surrendered voluntarily after negotiators established contact via telephone early Wednesday.",
    q: "In the structure of a news item text, what specific role do attributed statements from officials play?",
    opts: [
      "They serve as reliable sources supporting the background and credibility of the report",
      "They function as fictional dialogue advancing a mystery novel plot",
      "They provide subjective poetic imagery for an analytical essay",
      "They act as imperative commands directing the reader's personal behavior"
    ],
    ans: 0,
    whyRight: "Attributed quotes from authoritative figures provide factual backing and sources.",
    wrongDiag: { 1: "Fictional dialogue belongs to literature.", 2: "Poetic imagery belongs to poetry.", 3: "Imperative commands belong to instructions." }
  },
  {
    id: "QBING_E44",
    topic: "CAPTION TEXT",
    passage: "Volunteers from the Green Earth Initiative planting mangrove saplings along the erosion-prone coastline of Muara Gembong. [A. Rachman / Antara Photos]",
    q: "How does this caption complement the accompanying photograph effectively?",
    opts: [
      "It identifies the actors, activity, location, and photo credit without redundant guessing",
      "It provides a fictional commentary about sea monsters",
      "It lists unrelated meteorological data for the Sahara desert",
      "It offers instructions on how to bake a chocolate cake"
    ],
    ans: 0,
    whyRight: "Effective captions provide who, what, where, and attribution cleanly.",
    wrongDiag: { 1: "Sea monsters are irrelevant.", 2: "Sahara data has no connection.", 3: "Baking instructions are out of context." }
  },
  {
    id: "QBING_E45",
    topic: "OFFERING HELP SERVICES",
    passage: "You look overwhelmed with those heavy archive boxes. Shall I carry them up to the third-floor office for you?",
    q: "Which expression is most appropriate for accepting the offer politely?",
    opts: [
      "Thank you so much, that would be an enormous help to me.",
      "No, do it yourself because I am too tired to care.",
      "Why would you ever suggest such an unnecessary task?",
      "I refuse to accept any assistance from anyone."
    ],
    ans: 0,
    whyRight: "Polite acceptance expresses gratitude and acknowledges the helpful gesture.",
    wrongDiag: { 1: "Telling someone to do it themselves is rude.", 2: "Questioning necessity rudely rejects help.", 3: "Refusing aggressively violates etiquette." }
  },
  {
    id: "QBING_E46",
    topic: "VOCABULARY SYNONYM ANTONYM",
    passage: "The delegates reached a tentative agreement pending final budgetary approval from the board of directors.",
    q: "Which word is an exact antonym for the word 'tentative' as used in this context?",
    opts: [
      "Definitive or conclusive",
      "Uncertain or hesitant",
      "Temporary or provisional",
      "Ambiguous or vague"
    ],
    ans: 0,
    whyRight: "'Tentative' means provisional or not fully finalized; its antonym is definitive or conclusive.",
    wrongDiag: { 1: "Uncertain is a synonym.", 2: "Temporary is a synonym.", 3: "Ambiguous shares similar meaning." }
  },
  {
    id: "QBING_E47",
    topic: "PERSONIFICATION",
    passage: "The ancient oak tree stretched its gnarled fingers across the misty path, whispering secrets to the midnight wind.",
    q: "Which figurative device is prominently demonstrated in the sentence?",
    opts: [
      "Personification, attributing human characteristics to non-human elements",
      "Hyperbole, using extreme exaggeration to emphasize size",
      "Simile, making a direct comparison using 'like' or 'as'",
      "Irony, stating the exact opposite of what is intended"
    ],
    ans: 0,
    whyRight: "Personification gives human traits to inanimate objects or nature.",
    wrongDiag: { 1: "Hyperbole involves exaggeration.", 2: "Simile requires 'like' or 'as'.", 3: "Irony involves contradiction." }
  },
  {
    id: "QBING_E48",
    topic: "IDENTIFYING FEELINGS",
    passage: "Clutching the tattered letter to her chest, Clara stared at the empty platform, a suffocating lump rising in her throat as the train whistle faded.",
    q: "What emotional state or mood is best conveyed through Clara's actions?",
    opts: [
      "Deep sorrow, loneliness, and despair",
      "Extreme excitement and joyous anticipation",
      "Aggression and fierce competitive anger",
      "Complete indifference and apathy"
    ],
    ans: 0,
    whyRight: "Clutching a tattered letter with a lump in her throat signifies sorrow and heartbreak.",
    wrongDiag: { 1: "Excitement involves smiling or eager movement.", 2: "Anger requires confrontational behavior.", 3: "Indifference implies lack of emotion." }
  },
  {
    id: "QBING_E49",
    topic: "NARRATIVE TEXT",
    passage: "Long ago, in a secluded village nestled deep within the emerald mountains, lived a humble weaver named Kaelen. Every day, he spun silk threads infused with glowing pigments of twilight.",
    q: "What is the primary function of the opening paragraph in a narrative text?",
    opts: [
      "To introduce the characters, setting, and time of the story (Orientation)",
      "To present a major moral dilemma and resolve the central conflict",
      "To provide statistical data regarding weaving production in ancient times",
      "To argue against the industrialization of traditional handicrafts"
    ],
    ans: 0,
    whyRight: "The opening paragraph serves as the orientation, introducing characters, time, and setting.",
    wrongDiag: { 1: "Resolving conflict occurs in the resolution, not the opening.", 2: "Statistical data belongs to reports.", 3: "Argumentation belongs to exposition." }
  },
  {
    id: "QBING_E50",
    topic: "SENSORY DETAIL",
    passage: "The damp morning air carried the sharp fragrance of crushed pine needles, mingling with the low, distant rumble of a cascading waterfall.",
    q: "Which sensory detail is most prominently emphasized in the passage?",
    opts: [
      "Olfactory and auditory details (smell and sound)",
      "Gustatory and tactile details (taste and touch)",
      "Visual and statistical details (sight and data)",
      "Kinesthetic and chronological details (movement and time)"
    ],
    ans: 0,
    whyRight: "Fragrance relates to smell (olfactory) and rumble relates to sound (auditory).",
    wrongDiag: { 1: "No taste or physical touch is described.", 2: "No statistics are presented.", 3: "Time and movement are not the primary sensory focus." }
  },
  {
    id: "QBING_E51",
    topic: "GRAMMAR AND ADVERBS",
    passage: "Silently and cautiously, the investigator crept across the creaking wooden floorboards to inspect the open window.",
    q: "What grammatical role do the words 'Silently' and 'cautiously' play in the sentence?",
    opts: [
      "They function as adverbs of manner, describing how the action was performed",
      "They function as adjectives modifying the noun 'investigator'",
      "They function as conjunctions linking two independent clauses",
      "They function as temporal markers indicating when the event took place"
    ],
    ans: 0,
    whyRight: "Adverbs of manner explain how an action is carried out.",
    wrongDiag: { 1: "Adjectives modify nouns; these modify the verb 'crept'.", 2: "They do not link clauses.", 3: "They describe manner, not time." }
  },
  {
    id: "QBING_E52",
    topic: "CONDITIONAL SENTENCES",
    passage: "Had the research team calibrated the spectrometer prior to the experiment, they would have detected the anomalous isotope signature.",
    q: "What type of conditional structure is used here, and what is its implied factual meaning?",
    opts: [
      "Inverted Conditional Type 3, implying they did not calibrate it and missed the signature",
      "Conditional Type 1, implying a high probability of future scientific discovery",
      "Conditional Type 2, indicating an ongoing present inability to measure isotopes",
      "Zero Conditional, stating an invariable law of chemical reactions"
    ],
    ans: 0,
    whyRight: "Inverted Type 3 conditional expresses a past unreal condition and its past unreal result.",
    wrongDiag: { 1: "Type 1 deals with real future possibilities.", 2: "Type 2 refers to present hypothetical states.", 3: "Zero conditional states universal facts." }
  },
  {
    id: "QBING_E53",
    topic: "REPORT TEXT",
    passage: "Photosynthesis is the biochemical pathway by which phototrophs convert light energy into chemical energy. Oxygen is liberated as a primary byproduct.",
    q: "Which linguistic feature is most characteristic of scientific report texts in this passage?",
    opts: [
      "The extensive use of technical nomenclature and timeless present tense verbs",
      "The heavy reliance on subjective emotional anecdotes and suspenseful plotting",
      "The presence of direct character dialogue and first-person pronouns",
      "The use of past continuous tense to describe historical legends"
    ],
    ans: 0,
    whyRight: "Scientific reports utilize technical vocabulary and timeless present tense to state universal facts.",
    wrongDiag: { 1: "Emotional anecdotes belong to recounts.", 2: "First-person pronouns belong to narratives.", 3: "Past continuous describes ongoing past actions." }
  },
  {
    id: "QBING_E54",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of artificial intelligence in education argue that personalized algorithms maximize student engagement. Conversely, detractors contend that excessive screen time degrades human mentorship.",
    q: "What transitional function do words like 'Conversely' serve in a discussion text?",
    opts: [
      "To signal a strong contrast or opposition between arguments",
      "To summarize numerical data chronologically",
      "To introduce a direct supporting example",
      "To indicate a concluding personal opinion"
    ],
    ans: 0,
    whyRight: "Words like 'Conversely' signal contrast between differing viewpoints in a discussion.",
    wrongDiag: { 1: "Chronological summary requires temporal markers.", 2: "Supporting examples use 'for instance'.", 3: "Conclusions use 'in conclusion'." }
  },
  {
    id: "QBING_E55",
    topic: "HORTATORY EXPOSITION",
    passage: "It is imperative that municipal governments restrict heavy commercial trucks from residential zones during peak commuting hours. Lives are needlessly endangered daily.",
    q: "Which modal construction establishes the strong recommendation characteristic of hortatory exposition?",
    opts: [
      "The mandatory modal construction 'It is imperative that ... restrict'",
      "The past conditional structure 'might have restricted'",
      "The interrogative inquiry 'Should trucks be allowed?'",
      "The passive descriptive observation 'Trucks were parked'"
    ],
    ans: 0,
    whyRight: "'It is imperative that' acts as a strong deontic modal expression demanding action.",
    wrongDiag: { 1: "Past conditional expresses counterfactuals.", 2: "Interrogatives ask questions.", 3: "Passive observations state facts." }
  },
  {
    id: "QBING_E56",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The proliferation of unverified digital information undermines democratic deliberation. When algorithms prioritize sensationalism over verified reporting, public discourse devolves into polarization.",
    q: "How does the second sentence function relative to the first in this analytical exposition?",
    opts: [
      "It provides the logical causal mechanism explaining how the thesis assertion occurs",
      "It contradicts the premise established in the opening thesis statement",
      "It offers an unrelated humorous anecdote about social media influencers",
      "It lists chronological dates for the invention of printing presses"
    ],
    ans: 0,
    whyRight: "The second sentence explains the 'why' and 'how' supporting the opening thesis.",
    wrongDiag: { 1: "It supports rather than contradicts.", 2: "It is a serious sociological argument.", 3: "Printing press history is irrelevant." }
  },
  {
    id: "QBING_E57",
    topic: "REVIEW TEXT",
    passage: "While the cinematography achieves breathtaking visual grandeur, the convoluted script ultimately collapses under the weight of unresolved subplots.",
    q: "What balanced evaluative technique is demonstrated by the reviewer in this excerpt?",
    opts: [
      "Acknowledging positive artistic merits before highlighting critical flaws",
      "Dismissing the entire film without providing any specific criteria",
      "Focusing exclusively on the actor's personal biography outside of the film",
      "Translating the script word-for-word into an alternate language"
    ],
    ans: 0,
    whyRight: "Balanced reviews evaluate both strengths and weaknesses objectively.",
    wrongDiag: { 1: "Dismissing without criteria is subjective bias.", 2: "Personal biographies are separate.", 3: "Translation is not evaluative review." }
  },
  {
    id: "QBING_E58",
    topic: "JOB APPLICATION LETTER",
    passage: "Having successfully managed multi-channel digital campaigns for three consecutive years at Apex Media, I am confident in my ability to elevate your brand's market presence.",
    q: "What is the strategic purpose of this opening sentence in a professional cover letter?",
    opts: [
      "To highlight relevant professional qualifications and establish immediate value",
      "To inquire about vacation policies and salary negotiations before applying",
      "To complain about previous management practices at a former workplace",
      "To ask the hiring manager for personal book recommendations"
    ],
    ans: 0,
    whyRight: "Highlighting past accomplishments proves competency and adds immediate value.",
    wrongDiag: { 1: "Vacation policies are discussed after offers.", 2: "Complaining is unprofessional.", 3: "Book recommendations are irrelevant." }
  },
  {
    id: "QBING_E59",
    topic: "NEWS ITEM TEXT",
    passage: "According to precinct commander Chief Inspector Harsono, the suspect surrendered voluntarily after negotiators established contact via telephone early Wednesday.",
    q: "In the structure of a news item text, what specific role do attributed statements from officials play?",
    opts: [
      "They serve as reliable sources supporting the background and credibility of the report",
      "They function as fictional dialogue advancing a mystery novel plot",
      "They provide subjective poetic imagery for an analytical essay",
      "They act as imperative commands directing the reader's personal behavior"
    ],
    ans: 0,
    whyRight: "Attributed quotes from authoritative figures provide factual backing and sources.",
    wrongDiag: { 1: "Fictional dialogue belongs to literature.", 2: "Poetic imagery belongs to poetry.", 3: "Imperative commands belong to instructions." }
  },
  {
    id: "QBING_E60",
    topic: "CAPTION TEXT",
    passage: "Volunteers from the Green Earth Initiative planting mangrove saplings along the erosion-prone coastline of Muara Gembong. [A. Rachman / Antara Photos]",
    q: "How does this caption complement the accompanying photograph effectively?",
    opts: [
      "It identifies the actors, activity, location, and photo credit without redundant guessing",
      "It provides a fictional commentary about sea monsters",
      "It lists unrelated meteorological data for the Sahara desert",
      "It offers instructions on how to bake a chocolate cake"
    ],
    ans: 0,
    whyRight: "Effective captions provide who, what, where, and attribution cleanly.",
    wrongDiag: { 1: "Sea monsters are irrelevant.", 2: "Sahara data has no connection.", 3: "Baking instructions are out of context." }
  },
  {
    id: "QBING_E61",
    topic: "OFFERING HELP SERVICES",
    passage: "You look overwhelmed with those heavy archive boxes. Shall I carry them up to the third-floor office for you?",
    q: "Which expression is most appropriate for accepting the offer politely?",
    opts: [
      "Thank you so much, that would be an enormous help to me.",
      "No, do it yourself because I am too tired to care.",
      "Why would you ever suggest such an unnecessary task?",
      "I refuse to accept any assistance from anyone."
    ],
    ans: 0,
    whyRight: "Polite acceptance expresses gratitude and acknowledges the helpful gesture.",
    wrongDiag: { 1: "Telling someone to do it themselves is rude.", 2: "Questioning necessity rudely rejects help.", 3: "Refusing aggressively violates etiquette." }
  },
  {
    id: "QBING_E62",
    topic: "VOCABULARY SYNONYM ANTONYM",
    passage: "The delegates reached a tentative agreement pending final budgetary approval from the board of directors.",
    q: "Which word is an exact antonym for the word 'tentative' as used in this context?",
    opts: [
      "Definitive or conclusive",
      "Uncertain or hesitant",
      "Temporary or provisional",
      "Ambiguous or vague"
    ],
    ans: 0,
    whyRight: "'Tentative' means provisional or not fully finalized; its antonym is definitive or conclusive.",
    wrongDiag: { 1: "Uncertain is a synonym.", 2: "Temporary is a synonym.", 3: "Ambiguous shares similar meaning." }
  },
  {
    id: "QBING_E63",
    topic: "PERSONIFICATION",
    passage: "The ancient oak tree stretched its gnarled fingers across the misty path, whispering secrets to the midnight wind.",
    q: "Which figurative device is prominently demonstrated in the sentence?",
    opts: [
      "Personification, attributing human characteristics to non-human elements",
      "Hyperbole, using extreme exaggeration to emphasize size",
      "Simile, making a direct comparison using 'like' or 'as'",
      "Irony, stating the exact opposite of what is intended"
    ],
    ans: 0,
    whyRight: "Personification gives human traits to inanimate objects or nature.",
    wrongDiag: { 1: "Hyperbole involves exaggeration.", 2: "Simile requires 'like' or 'as'.", 3: "Irony involves contradiction." }
  },
  {
    id: "QBING_E64",
    topic: "IDENTIFYING FEELINGS",
    passage: "Clutching the tattered letter to her chest, Clara stared at the empty platform, a suffocating lump rising in her throat as the train whistle faded.",
    q: "What emotional state or mood is best conveyed through Clara's actions?",
    opts: [
      "Deep sorrow, loneliness, and despair",
      "Extreme excitement and joyous anticipation",
      "Aggression and fierce competitive anger",
      "Complete indifference and apathy"
    ],
    ans: 0,
    whyRight: "Clutching a tattered letter with a lump in her throat signifies sorrow and heartbreak.",
    wrongDiag: { 1: "Excitement involves smiling or eager movement.", 2: "Anger requires confrontational behavior.", 3: "Indifference implies lack of emotion." }
  },
  {
    id: "QBING_E65",
    topic: "NARRATIVE TEXT",
    passage: "Long ago, in a secluded village nestled deep within the emerald mountains, lived a humble weaver named Kaelen. Every day, he spun silk threads infused with glowing pigments of twilight.",
    q: "What is the primary function of the opening paragraph in a narrative text?",
    opts: [
      "To introduce the characters, setting, and time of the story (Orientation)",
      "To present a major moral dilemma and resolve the central conflict",
      "To provide statistical data regarding weaving production in ancient times",
      "To argue against the industrialization of traditional handicrafts"
    ],
    ans: 0,
    whyRight: "The opening paragraph serves as the orientation, introducing characters, time, and setting.",
    wrongDiag: { 1: "Resolving conflict occurs in the resolution, not the opening.", 2: "Statistical data belongs to reports.", 3: "Argumentation belongs to exposition." }
  },
  {
    id: "QBING_E66",
    topic: "SENSORY DETAIL",
    passage: "The damp morning air carried the sharp fragrance of crushed pine needles, mingling with the low, distant rumble of a cascading waterfall.",
    q: "Which sensory detail is most prominently emphasized in the passage?",
    opts: [
      "Olfactory and auditory details (smell and sound)",
      "Gustatory and tactile details (taste and touch)",
      "Visual and statistical details (sight and data)",
      "Kinesthetic and chronological details (movement and time)"
    ],
    ans: 0,
    whyRight: "Fragrance relates to smell (olfactory) and rumble relates to sound (auditory).",
    wrongDiag: { 1: "No taste or physical touch is described.", 2: "No statistics are presented.", 3: "Time and movement are not the primary sensory focus." }
  },
  {
    id: "QBING_E67",
    topic: "GRAMMAR AND ADVERBS",
    passage: "Silently and cautiously, the investigator crept across the creaking wooden floorboards to inspect the open window.",
    q: "What grammatical role do the words 'Silently' and 'cautiously' play in the sentence?",
    opts: [
      "They function as adverbs of manner, describing how the action was performed",
      "They function as adjectives modifying the noun 'investigator'",
      "They function as conjunctions linking two independent clauses",
      "They function as temporal markers indicating when the event took place"
    ],
    ans: 0,
    whyRight: "Adverbs of manner explain how an action is carried out.",
    wrongDiag: { 1: "Adjectives modify nouns; these modify the verb 'crept'.", 2: "They do not link clauses.", 3: "They describe manner, not time." }
  },
  {
    id: "QBING_E68",
    topic: "CONDITIONAL SENTENCES",
    passage: "Had the research team calibrated the spectrometer prior to the experiment, they would have detected the anomalous isotope signature.",
    q: "What type of conditional structure is used here, and what is its implied factual meaning?",
    opts: [
      "Inverted Conditional Type 3, implying they did not calibrate it and missed the signature",
      "Conditional Type 1, implying a high probability of future scientific discovery",
      "Conditional Type 2, indicating an ongoing present inability to measure isotopes",
      "Zero Conditional, stating an invariable law of chemical reactions"
    ],
    ans: 0,
    whyRight: "Inverted Type 3 conditional expresses a past unreal condition and its past unreal result.",
    wrongDiag: { 1: "Type 1 deals with real future possibilities.", 2: "Type 2 refers to present hypothetical states.", 3: "Zero conditional states universal facts." }
  },
  {
    id: "QBING_E69",
    topic: "REPORT TEXT",
    passage: "Photosynthesis is the biochemical pathway by which phototrophs convert light energy into chemical energy. Oxygen is liberated as a primary byproduct.",
    q: "Which linguistic feature is most characteristic of scientific report texts in this passage?",
    opts: [
      "The extensive use of technical nomenclature and timeless present tense verbs",
      "The heavy reliance on subjective emotional anecdotes and suspenseful plotting",
      "The presence of direct character dialogue and first-person pronouns",
      "The use of past continuous tense to describe historical legends"
    ],
    ans: 0,
    whyRight: "Scientific reports utilize technical vocabulary and timeless present tense to state universal facts.",
    wrongDiag: { 1: "Emotional anecdotes belong to recounts.", 2: "First-person pronouns belong to narratives.", 3: "Past continuous describes ongoing past actions." }
  },
  {
    id: "QBING_E70",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of artificial intelligence in education argue that personalized algorithms maximize student engagement. Conversely, detractors contend that excessive screen time degrades human mentorship.",
    q: "What transitional function do words like 'Conversely' serve in a discussion text?",
    opts: [
      "To signal a strong contrast or opposition between arguments",
      "To summarize numerical data chronologically",
      "To introduce a direct supporting example",
      "To indicate a concluding personal opinion"
    ],
    ans: 0,
    whyRight: "Words like 'Conversely' signal contrast between differing viewpoints in a discussion.",
    wrongDiag: { 1: "Chronological summary requires temporal markers.", 2: "Supporting examples use 'for instance'.", 3: "Conclusions use 'in conclusion'." }
  },

  // ==========================================
  // PART 2: MEDIUM QUESTIONS (70 ITEMS)
  // ==========================================
  {
    id: "QBING_M01",
    topic: "HORTATORY EXPOSITION",
    passage: "It is imperative that municipal governments restrict heavy commercial trucks from residential zones during peak commuting hours. Lives are needlessly endangered daily.",
    q: "Which modal construction establishes the strong recommendation characteristic of hortatory exposition?",
    opts: [
      "The mandatory modal construction 'It is imperative that ... restrict'",
      "The past conditional structure 'might have restricted'",
      "The interrogative inquiry 'Should trucks be allowed?'",
      "The passive descriptive observation 'Trucks were parked'"
    ],
    ans: 0,
    whyRight: "'It is imperative that' acts as a strong deontic modal expression demanding action.",
    wrongDiag: { 1: "Past conditional expresses counterfactuals.", 2: "Interrogatives ask questions.", 3: "Passive observations state facts." }
  },
  {
    id: "QBING_M02",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The proliferation of unverified digital information undermines democratic deliberation. When algorithms prioritize sensationalism over verified reporting, public discourse devolves into polarization.",
    q: "How does the second sentence function relative to the first in this analytical exposition?",
    opts: [
      "It provides the logical causal mechanism explaining how the thesis assertion occurs",
      "It contradicts the premise established in the opening thesis statement",
      "It offers an unrelated humorous anecdote about social media influencers",
      "It lists chronological dates for the invention of printing presses"
    ],
    ans: 0,
    whyRight: "The second sentence explains the 'why' and 'how' supporting the opening thesis.",
    wrongDiag: { 1: "It supports rather than contradicts.", 2: "It is a serious sociological argument.", 3: "Printing press history is irrelevant." }
  },
  {
    id: "QBING_M03",
    topic: "REVIEW TEXT",
    passage: "While the cinematography achieves breathtaking visual grandeur, the convoluted script ultimately collapses under the weight of unresolved subplots.",
    q: "What balanced evaluative technique is demonstrated by the reviewer in this excerpt?",
    opts: [
      "Acknowledging positive artistic merits before highlighting critical flaws",
      "Dismissing the entire film without providing any specific criteria",
      "Focusing exclusively on the actor's personal biography outside of the film",
      "Translating the script word-for-word into an alternate language"
    ],
    ans: 0,
    whyRight: "Balanced reviews evaluate both strengths and weaknesses objectively.",
    wrongDiag: { 1: "Dismissing without criteria is subjective bias.", 2: "Personal biographies are separate.", 3: "Translation is not evaluative review." }
  },
  {
    id: "QBING_M04",
    topic: "JOB APPLICATION LETTER",
    passage: "Having successfully managed multi-channel digital campaigns for three consecutive years at Apex Media, I am confident in my ability to elevate your brand's market presence.",
    q: "What is the strategic purpose of this opening sentence in a professional cover letter?",
    opts: [
      "To highlight relevant professional qualifications and establish immediate value",
      "To inquire about vacation policies and salary negotiations before applying",
      "To complain about previous management practices at a former workplace",
      "To ask the hiring manager for personal book recommendations"
    ],
    ans: 0,
    whyRight: "Highlighting past accomplishments proves competency and adds immediate value.",
    wrongDiag: { 1: "Vacation policies are discussed after offers.", 2: "Complaining is unprofessional.", 3: "Book recommendations are irrelevant." }
  },
  {
    id: "QBING_M05",
    topic: "NEWS ITEM TEXT",
    passage: "According to precinct commander Chief Inspector Harsono, the suspect surrendered voluntarily after negotiators established contact via telephone early Wednesday.",
    q: "In the structure of a news item text, what specific role do attributed statements from officials play?",
    opts: [
      "They serve as reliable sources supporting the background and credibility of the report",
      "They function as fictional dialogue advancing a mystery novel plot",
      "They provide subjective poetic imagery for an analytical essay",
      "They act as imperative commands directing the reader's personal behavior"
    ],
    ans: 0,
    whyRight: "Attributed quotes from authoritative figures provide factual backing and sources.",
    wrongDiag: { 1: "Fictional dialogue belongs to literature.", 2: "Poetic imagery belongs to poetry.", 3: "Imperative commands belong to instructions." }
  },
  {
    id: "QBING_M06",
    topic: "CAPTION TEXT",
    passage: "Volunteers from the Green Earth Initiative planting mangrove saplings along the erosion-prone coastline of Muara Gembong. [A. Rachman / Antara Photos]",
    q: "How does this caption complement the accompanying photograph effectively?",
    opts: [
      "It identifies the actors, activity, location, and photo credit without redundant guessing",
      "It provides a fictional commentary about sea monsters",
      "It lists unrelated meteorological data for the Sahara desert",
      "It offers instructions on how to bake a chocolate cake"
    ],
    ans: 0,
    whyRight: "Effective captions provide who, what, where, and attribution cleanly.",
    wrongDiag: { 1: "Sea monsters are irrelevant.", 2: "Sahara data has no connection.", 3: "Baking instructions are out of context." }
  },
  {
    id: "QBING_M07",
    topic: "OFFERING HELP SERVICES",
    passage: "You look overwhelmed with those heavy archive boxes. Shall I carry them up to the third-floor office for you?",
    q: "Which expression is most appropriate for accepting the offer politely?",
    opts: [
      "Thank you so much, that would be an enormous help to me.",
      "No, do it yourself because I am too tired to care.",
      "Why would you ever suggest such an unnecessary task?",
      "I refuse to accept any assistance from anyone."
    ],
    ans: 0,
    whyRight: "Polite acceptance expresses gratitude and acknowledges the helpful gesture.",
    wrongDiag: { 1: "Telling someone to do it themselves is rude.", 2: "Questioning necessity rudely rejects help.", 3: "Refusing aggressively violates etiquette." }
  },
  {
    id: "QBING_M08",
    topic: "VOCABULARY SYNONYM ANTONYM",
    passage: "The delegates reached a tentative agreement pending final budgetary approval from the board of directors.",
    q: "Which word is an exact antonym for the word 'tentative' as used in this context?",
    opts: [
      "Definitive or conclusive",
      "Uncertain or hesitant",
      "Temporary or provisional",
      "Ambiguous or vague"
    ],
    ans: 0,
    whyRight: "'Tentative' means provisional or not fully finalized; its antonym is definitive or conclusive.",
    wrongDiag: { 1: "Uncertain is a synonym.", 2: "Temporary is a synonym.", 3: "Ambiguous shares similar meaning." }
  },
  {
    id: "QBING_M09",
    topic: "PERSONIFICATION",
    passage: "The ancient oak tree stretched its gnarled fingers across the misty path, whispering secrets to the midnight wind.",
    q: "Which figurative device is prominently demonstrated in the sentence?",
    opts: [
      "Personification, attributing human characteristics to non-human elements",
      "Hyperbole, using extreme exaggeration to emphasize size",
      "Simile, making a direct comparison using 'like' or 'as'",
      "Irony, stating the exact opposite of what is intended"
    ],
    ans: 0,
    whyRight: "Personification gives human traits to inanimate objects or nature.",
    wrongDiag: { 1: "Hyperbole involves exaggeration.", 2: "Simile requires 'like' or 'as'.", 3: "Irony involves contradiction." }
  },
  {
    id: "QBING_M10",
    topic: "IDENTIFYING FEELINGS",
    passage: "Clutching the tattered letter to her chest, Clara stared at the empty platform, a suffocating lump rising in her throat as the train whistle faded.",
    q: "What emotional state or mood is best conveyed through Clara's actions?",
    opts: [
      "Deep sorrow, loneliness, and despair",
      "Extreme excitement and joyous anticipation",
      "Aggression and fierce competitive anger",
      "Complete indifference and apathy"
    ],
    ans: 0,
    whyRight: "Clutching a tattered letter with a lump in her throat signifies sorrow and heartbreak.",
    wrongDiag: { 1: "Excitement involves smiling or eager movement.", 2: "Anger requires confrontational behavior.", 3: "Indifference implies lack of emotion." }
  },
  {
    id: "QBING_M11",
    topic: "NARRATIVE TEXT",
    passage: "Long ago, in a secluded village nestled deep within the emerald mountains, lived a humble weaver named Kaelen. Every day, he spun silk threads infused with glowing pigments of twilight.",
    q: "What is the primary function of the opening paragraph in a narrative text?",
    opts: [
      "To introduce the characters, setting, and time of the story (Orientation)",
      "To present a major moral dilemma and resolve the central conflict",
      "To provide statistical data regarding weaving production in ancient times",
      "To argue against the industrialization of traditional handicrafts"
    ],
    ans: 0,
    whyRight: "The opening paragraph serves as the orientation, introducing characters, time, and setting.",
    wrongDiag: { 1: "Resolving conflict occurs in the resolution, not the opening.", 2: "Statistical data belongs to reports.", 3: "Argumentation belongs to exposition." }
  },
  {
    id: "QBING_M12",
    topic: "SENSORY DETAIL",
    passage: "The damp morning air carried the sharp fragrance of crushed pine needles, mingling with the low, distant rumble of a cascading waterfall.",
    q: "Which sensory detail is most prominently emphasized in the passage?",
    opts: [
      "Olfactory and auditory details (smell and sound)",
      "Gustatory and tactile details (taste and touch)",
      "Visual and statistical details (sight and data)",
      "Kinesthetic and chronological details (movement and time)"
    ],
    ans: 0,
    whyRight: "Fragrance relates to smell (olfactory) and rumble relates to sound (auditory).",
    wrongDiag: { 1: "No taste or physical touch is described.", 2: "No statistics are presented.", 3: "Time and movement are not the primary sensory focus." }
  },
  {
    id: "QBING_M13",
    topic: "GRAMMAR AND ADVERBS",
    passage: "Silently and cautiously, the investigator crept across the creaking wooden floorboards to inspect the open window.",
    q: "What grammatical role do the words 'Silently' and 'cautiously' play in the sentence?",
    opts: [
      "They function as adverbs of manner, describing how the action was performed",
      "They function as adjectives modifying the noun 'investigator'",
      "They function as conjunctions linking two independent clauses",
      "They function as temporal markers indicating when the event took place"
    ],
    ans: 0,
    whyRight: "Adverbs of manner explain how an action is carried out.",
    wrongDiag: { 1: "Adjectives modify nouns; these modify the verb 'crept'.", 2: "They do not link clauses.", 3: "They describe manner, not time." }
  },
  {
    id: "QBING_M14",
    topic: "CONDITIONAL SENTENCES",
    passage: "Had the research team calibrated the spectrometer prior to the experiment, they would have detected the anomalous isotope signature.",
    q: "What type of conditional structure is used here, and what is its implied factual meaning?",
    opts: [
      "Inverted Conditional Type 3, implying they did not calibrate it and missed the signature",
      "Conditional Type 1, implying a high probability of future scientific discovery",
      "Conditional Type 2, indicating an ongoing present inability to measure isotopes",
      "Zero Conditional, stating an invariable law of chemical reactions"
    ],
    ans: 0,
    whyRight: "Inverted Type 3 conditional expresses a past unreal condition and its past unreal result.",
    wrongDiag: { 1: "Type 1 deals with real future possibilities.", 2: "Type 2 refers to present hypothetical states.", 3: "Zero conditional states universal facts." }
  },
  {
    id: "QBING_M15",
    topic: "REPORT TEXT",
    passage: "Photosynthesis is the biochemical pathway by which phototrophs convert light energy into chemical energy. Oxygen is liberated as a primary byproduct.",
    q: "Which linguistic feature is most characteristic of scientific report texts in this passage?",
    opts: [
      "The extensive use of technical nomenclature and timeless present tense verbs",
      "The heavy reliance on subjective emotional anecdotes and suspenseful plotting",
      "The presence of direct character dialogue and first-person pronouns",
      "The use of past continuous tense to describe historical legends"
    ],
    ans: 0,
    whyRight: "Scientific reports utilize technical vocabulary and timeless present tense to state universal facts.",
    wrongDiag: { 1: "Emotional anecdotes belong to recounts.", 2: "First-person pronouns belong to narratives.", 3: "Past continuous describes ongoing past actions." }
  },
  {
    id: "QBING_M16",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of artificial intelligence in education argue that personalized algorithms maximize student engagement. Conversely, detractors contend that excessive screen time degrades human mentorship.",
    q: "What transitional function do words like 'Conversely' serve in a discussion text?",
    opts: [
      "To signal a strong contrast or opposition between arguments",
      "To summarize numerical data chronologically",
      "To introduce a direct supporting example",
      "To indicate a concluding personal opinion"
    ],
    ans: 0,
    whyRight: "Words like 'Conversely' signal contrast between differing viewpoints in a discussion.",
    wrongDiag: { 1: "Chronological summary requires temporal markers.", 2: "Supporting examples use 'for instance'.", 3: "Conclusions use 'in conclusion'." }
  },
  {
    id: "QBING_M17",
    topic: "HORTATORY EXPOSITION",
    passage: "It is imperative that municipal governments restrict heavy commercial trucks from residential zones during peak commuting hours. Lives are needlessly endangered daily.",
    q: "Which modal construction establishes the strong recommendation characteristic of hortatory exposition?",
    opts: [
      "The mandatory modal construction 'It is imperative that ... restrict'",
      "The past conditional structure 'might have restricted'",
      "The interrogative inquiry 'Should trucks be allowed?'",
      "The passive descriptive observation 'Trucks were parked'"
    ],
    ans: 0,
    whyRight: "'It is imperative that' acts as a strong deontic modal expression demanding action.",
    wrongDiag: { 1: "Past conditional expresses counterfactuals.", 2: "Interrogatives ask questions.", 3: "Passive observations state facts." }
  },
  {
    id: "QBING_M18",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The proliferation of unverified digital information undermines democratic deliberation. When algorithms prioritize sensationalism over verified reporting, public discourse devolves into polarization.",
    q: "How does the second sentence function relative to the first in this analytical exposition?",
    opts: [
      "It provides the logical causal mechanism explaining how the thesis assertion occurs",
      "It contradicts the premise established in the opening thesis statement",
      "It offers an unrelated humorous anecdote about social media influencers",
      "It lists chronological dates for the invention of printing presses"
    ],
    ans: 0,
    whyRight: "The second sentence explains the 'why' and 'how' supporting the opening thesis.",
    wrongDiag: { 1: "It supports rather than contradicts.", 2: "It is a serious sociological argument.", 3: "Printing press history is irrelevant." }
  },
  {
    id: "QBING_M19",
    topic: "REVIEW TEXT",
    passage: "While the cinematography achieves breathtaking visual grandeur, the convoluted script ultimately collapses under the weight of unresolved subplots.",
    q: "What balanced evaluative technique is demonstrated by the reviewer in this excerpt?",
    opts: [
      "Acknowledging positive artistic merits before highlighting critical flaws",
      "Dismissing the entire film without providing any specific criteria",
      "Focusing exclusively on the actor's personal biography outside of the film",
      "Translating the script word-for-word into an alternate language"
    ],
    ans: 0,
    whyRight: "Balanced reviews evaluate both strengths and weaknesses objectively.",
    wrongDiag: { 1: "Dismissing without criteria is subjective bias.", 2: "Personal biographies are separate.", 3: "Translation is not evaluative review." }
  },
  {
    id: "QBING_M20",
    topic: "JOB APPLICATION LETTER",
    passage: "Having successfully managed multi-channel digital campaigns for three consecutive years at Apex Media, I am confident in my ability to elevate your brand's market presence.",
    q: "What is the strategic purpose of this opening sentence in a professional cover letter?",
    opts: [
      "To highlight relevant professional qualifications and establish immediate value",
      "To inquire about vacation policies and salary negotiations before applying",
      "To complain about previous management practices at a former workplace",
      "To ask the hiring manager for personal book recommendations"
    ],
    ans: 0,
    whyRight: "Highlighting past accomplishments proves competency and adds immediate value.",
    wrongDiag: { 1: "Vacation policies are discussed after offers.", 2: "Complaining is unprofessional.", 3: "Book recommendations are irrelevant." }
  },
  {
    id: "QBING_M21",
    topic: "NEWS ITEM TEXT",
    passage: "According to precinct commander Chief Inspector Harsono, the suspect surrendered voluntarily after negotiators established contact via telephone early Wednesday.",
    q: "In the structure of a news item text, what specific role do attributed statements from officials play?",
    opts: [
      "They serve as reliable sources supporting the background and credibility of the report",
      "They function as fictional dialogue advancing a mystery novel plot",
      "They provide subjective poetic imagery for an analytical essay",
      "They act as imperative commands directing the reader's personal behavior"
    ],
    ans: 0,
    whyRight: "Attributed quotes from authoritative figures provide factual backing and sources.",
    wrongDiag: { 1: "Fictional dialogue belongs to literature.", 2: "Poetic imagery belongs to poetry.", 3: "Imperative commands belong to instructions." }
  },
  {
    id: "QBING_M22",
    topic: "CAPTION TEXT",
    passage: "Volunteers from the Green Earth Initiative planting mangrove saplings along the erosion-prone coastline of Muara Gembong. [A. Rachman / Antara Photos]",
    q: "How does this caption complement the accompanying photograph effectively?",
    opts: [
      "It identifies the actors, activity, location, and photo credit without redundant guessing",
      "It provides a fictional commentary about sea monsters",
      "It lists unrelated meteorological data for the Sahara desert",
      "It offers instructions on how to bake a chocolate cake"
    ],
    ans: 0,
    whyRight: "Effective captions provide who, what, where, and attribution cleanly.",
    wrongDiag: { 1: "Sea monsters are irrelevant.", 2: "Sahara data has no connection.", 3: "Baking instructions are out of context." }
  },
  {
    id: "QBING_M23",
    topic: "OFFERING HELP SERVICES",
    passage: "You look overwhelmed with those heavy archive boxes. Shall I carry them up to the third-floor office for you?",
    q: "Which expression is most appropriate for accepting the offer politely?",
    opts: [
      "Thank you so much, that would be an enormous help to me.",
      "No, do it yourself because I am too tired to care.",
      "Why would you ever suggest such an unnecessary task?",
      "I refuse to accept any assistance from anyone."
    ],
    ans: 0,
    whyRight: "Polite acceptance expresses gratitude and acknowledges the helpful gesture.",
    wrongDiag: { 1: "Telling someone to do it themselves is rude.", 2: "Questioning necessity rudely rejects help.", 3: "Refusing aggressively violates etiquette." }
  },
  {
    id: "QBING_M24",
    topic: "VOCABULARY SYNONYM ANTONYM",
    passage: "The delegates reached a tentative agreement pending final budgetary approval from the board of directors.",
    q: "Which word is an exact antonym for the word 'tentative' as used in this context?",
    opts: [
      "Definitive or conclusive",
      "Uncertain or hesitant",
      "Temporary or provisional",
      "Ambiguous or vague"
    ],
    ans: 0,
    whyRight: "'Tentative' means provisional or not fully finalized; its antonym is definitive or conclusive.",
    wrongDiag: { 1: "Uncertain is a synonym.", 2: "Temporary is a synonym.", 3: "Ambiguous shares similar meaning." }
  },
  {
    id: "QBING_M25",
    topic: "PERSONIFICATION",
    passage: "The ancient oak tree stretched its gnarled fingers across the misty path, whispering secrets to the midnight wind.",
    q: "Which figurative device is prominently demonstrated in the sentence?",
    opts: [
      "Personification, attributing human characteristics to non-human elements",
      "Hyperbole, using extreme exaggeration to emphasize size",
      "Simile, making a direct comparison using 'like' or 'as'",
      "Irony, stating the exact opposite of what is intended"
    ],
    ans: 0,
    whyRight: "Personification gives human traits to inanimate objects or nature.",
    wrongDiag: { 1: "Hyperbole involves exaggeration.", 2: "Simile requires 'like' or 'as'.", 3: "Irony involves contradiction." }
  },
  {
    id: "QBING_M26",
    topic: "IDENTIFYING FEELINGS",
    passage: "Clutching the tattered letter to her chest, Clara stared at the empty platform, a suffocating lump rising in her throat as the train whistle faded.",
    q: "What emotional state or mood is best conveyed through Clara's actions?",
    opts: [
      "Deep sorrow, loneliness, and despair",
      "Extreme excitement and joyous anticipation",
      "Aggression and fierce competitive anger",
      "Complete indifference and apathy"
    ],
    ans: 0,
    whyRight: "Clutching a tattered letter with a lump in her throat signifies sorrow and heartbreak.",
    wrongDiag: { 1: "Excitement involves smiling or eager movement.", 2: "Anger requires confrontational behavior.", 3: "Indifference implies lack of emotion." }
  },
  {
    id: "QBING_M27",
    topic: "NARRATIVE TEXT",
    passage: "Long ago, in a secluded village nestled deep within the emerald mountains, lived a humble weaver named Kaelen. Every day, he spun silk threads infused with glowing pigments of twilight.",
    q: "What is the primary function of the opening paragraph in a narrative text?",
    opts: [
      "To introduce the characters, setting, and time of the story (Orientation)",
      "To present a major moral dilemma and resolve the central conflict",
      "To provide statistical data regarding weaving production in ancient times",
      "To argue against the industrialization of traditional handicrafts"
    ],
    ans: 0,
    whyRight: "The opening paragraph serves as the orientation, introducing characters, time, and setting.",
    wrongDiag: { 1: "Resolving conflict occurs in the resolution, not the opening.", 2: "Statistical data belongs to reports.", 3: "Argumentation belongs to exposition." }
  },
  {
    id: "QBING_M28",
    topic: "SENSORY DETAIL",
    passage: "The damp morning air carried the sharp fragrance of crushed pine needles, mingling with the low, distant rumble of a cascading waterfall.",
    q: "Which sensory detail is most prominently emphasized in the passage?",
    opts: [
      "Olfactory and auditory details (smell and sound)",
      "Gustatory and tactile details (taste and touch)",
      "Visual and statistical details (sight and data)",
      "Kinesthetic and chronological details (movement and time)"
    ],
    ans: 0,
    whyRight: "Fragrance relates to smell (olfactory) and rumble relates to sound (auditory).",
    wrongDiag: { 1: "No taste or physical touch is described.", 2: "No statistics are presented.", 3: "Time and movement are not the primary sensory focus." }
  },
  {
    id: "QBING_M29",
    topic: "GRAMMAR AND ADVERBS",
    passage: "Silently and cautiously, the investigator crept across the creaking wooden floorboards to inspect the open window.",
    q: "What grammatical role do the words 'Silently' and 'cautiously' play in the sentence?",
    opts: [
      "They function as adverbs of manner, describing how the action was performed",
      "They function as adjectives modifying the noun 'investigator'",
      "They function as conjunctions linking two independent clauses",
      "They function as temporal markers indicating when the event took place"
    ],
    ans: 0,
    whyRight: "Adverbs of manner explain how an action is carried out.",
    wrongDiag: { 1: "Adjectives modify nouns; these modify the verb 'crept'.", 2: "They do not link clauses.", 3: "They describe manner, not time." }
  },
  {
    id: "QBING_M30",
    topic: "CONDITIONAL SENTENCES",
    passage: "Had the research team calibrated the spectrometer prior to the experiment, they would have detected the anomalous isotope signature.",
    q: "What type of conditional structure is used here, and what is its implied factual meaning?",
    opts: [
      "Inverted Conditional Type 3, implying they did not calibrate it and missed the signature",
      "Conditional Type 1, implying a high probability of future scientific discovery",
      "Conditional Type 2, indicating an ongoing present inability to measure isotopes",
      "Zero Conditional, stating an invariable law of chemical reactions"
    ],
    ans: 0,
    whyRight: "Inverted Type 3 conditional expresses a past unreal condition and its past unreal result.",
    wrongDiag: { 1: "Type 1 deals with real future possibilities.", 2: "Type 2 refers to present hypothetical states.", 3: "Zero conditional states universal facts." }
  },
  {
    id: "QBING_M31",
    topic: "REPORT TEXT",
    passage: "Photosynthesis is the biochemical pathway by which phototrophs convert light energy into chemical energy. Oxygen is liberated as a primary byproduct.",
    q: "Which linguistic feature is most characteristic of scientific report texts in this passage?",
    opts: [
      "The extensive use of technical nomenclature and timeless present tense verbs",
      "The heavy reliance on subjective emotional anecdotes and suspenseful plotting",
      "The presence of direct character dialogue and first-person pronouns",
      "The use of past continuous tense to describe historical legends"
    ],
    ans: 0,
    whyRight: "Scientific reports utilize technical vocabulary and timeless present tense to state universal facts.",
    wrongDiag: { 1: "Emotional anecdotes belong to recounts.", 2: "First-person pronouns belong to narratives.", 3: "Past continuous describes ongoing past actions." }
  },
  {
    id: "QBING_M32",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of artificial intelligence in education argue that personalized algorithms maximize student engagement. Conversely, detractors contend that excessive screen time degrades human mentorship.",
    q: "What transitional function do words like 'Conversely' serve in a discussion text?",
    opts: [
      "To signal a strong contrast or opposition between arguments",
      "To summarize numerical data chronologically",
      "To introduce a direct supporting example",
      "To indicate a concluding personal opinion"
    ],
    ans: 0,
    whyRight: "Words like 'Conversely' signal contrast between differing viewpoints in a discussion.",
    wrongDiag: { 1: "Chronological summary requires temporal markers.", 2: "Supporting examples use 'for instance'.", 3: "Conclusions use 'in conclusion'." }
  },
  {
    id: "QBING_M33",
    topic: "HORTATORY EXPOSITION",
    passage: "It is imperative that municipal governments restrict heavy commercial trucks from residential zones during peak commuting hours. Lives are needlessly endangered daily.",
    q: "Which modal construction establishes the strong recommendation characteristic of hortatory exposition?",
    opts: [
      "The mandatory modal construction 'It is imperative that ... restrict'",
      "The past conditional structure 'might have restricted'",
      "The interrogative inquiry 'Should trucks be allowed?'",
      "The passive descriptive observation 'Trucks were parked'"
    ],
    ans: 0,
    whyRight: "'It is imperative that' acts as a strong deontic modal expression demanding action.",
    wrongDiag: { 1: "Past conditional expresses counterfactuals.", 2: "Interrogatives ask questions.", 3: "Passive observations state facts." }
  },
  {
    id: "QBING_M34",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The proliferation of unverified digital information undermines democratic deliberation. When algorithms prioritize sensationalism over verified reporting, public discourse devolves into polarization.",
    q: "How does the second sentence function relative to the first in this analytical exposition?",
    opts: [
      "It provides the logical causal mechanism explaining how the thesis assertion occurs",
      "It contradicts the premise established in the opening thesis statement",
      "It offers an unrelated humorous anecdote about social media influencers",
      "It lists chronological dates for the invention of printing presses"
    ],
    ans: 0,
    whyRight: "The second sentence explains the 'why' and 'how' supporting the opening thesis.",
    wrongDiag: { 1: "It supports rather than contradicts.", 2: "It is a serious sociological argument.", 3: "Printing press history is irrelevant." }
  },
  {
    id: "QBING_M35",
    topic: "REVIEW TEXT",
    passage: "While the cinematography achieves breathtaking visual grandeur, the convoluted script ultimately collapses under the weight of unresolved subplots.",
    q: "What balanced evaluative technique is demonstrated by the reviewer in this excerpt?",
    opts: [
      "Acknowledging positive artistic merits before highlighting critical flaws",
      "Dismissing the entire film without providing any specific criteria",
      "Focusing exclusively on the actor's personal biography outside of the film",
      "Translating the script word-for-word into an alternate language"
    ],
    ans: 0,
    whyRight: "Balanced reviews evaluate both strengths and weaknesses objectively.",
    wrongDiag: { 1: "Dismissing without criteria is subjective bias.", 2: "Personal biographies are separate.", 3: "Translation is not evaluative review." }
  },
  {
    id: "QBING_M36",
    topic: "JOB APPLICATION LETTER",
    passage: "Having successfully managed multi-channel digital campaigns for three consecutive years at Apex Media, I am confident in my ability to elevate your brand's market presence.",
    q: "What is the strategic purpose of this opening sentence in a professional cover letter?",
    opts: [
      "To highlight relevant professional qualifications and establish immediate value",
      "To inquire about vacation policies and salary negotiations before applying",
      "To complain about previous management practices at a former workplace",
      "To ask the hiring manager for personal book recommendations"
    ],
    ans: 0,
    whyRight: "Highlighting past accomplishments proves competency and adds immediate value.",
    wrongDiag: { 1: "Vacation policies are discussed after offers.", 2: "Complaining is unprofessional.", 3: "Book recommendations are irrelevant." }
  },
  {
    id: "QBING_M37",
    topic: "NEWS ITEM TEXT",
    passage: "According to precinct commander Chief Inspector Harsono, the suspect surrendered voluntarily after negotiators established contact via telephone early Wednesday.",
    q: "In the structure of a news item text, what specific role do attributed statements from officials play?",
    opts: [
      "They serve as reliable sources supporting the background and credibility of the report",
      "They function as fictional dialogue advancing a mystery novel plot",
      "They provide subjective poetic imagery for an analytical essay",
      "They act as imperative commands directing the reader's personal behavior"
    ],
    ans: 0,
    whyRight: "Attributed quotes from authoritative figures provide factual backing and sources.",
    wrongDiag: { 1: "Fictional dialogue belongs to literature.", 2: "Poetic imagery belongs to poetry.", 3: "Imperative commands belong to instructions." }
  },
  {
    id: "QBING_M38",
    topic: "CAPTION TEXT",
    passage: "Volunteers from the Green Earth Initiative planting mangrove saplings along the erosion-prone coastline of Muara Gembong. [A. Rachman / Antara Photos]",
    q: "How does this caption complement the accompanying photograph effectively?",
    opts: [
      "It identifies the actors, activity, location, and photo credit without redundant guessing",
      "It provides a fictional commentary about sea monsters",
      "It lists unrelated meteorological data for the Sahara desert",
      "It offers instructions on how to bake a chocolate cake"
    ],
    ans: 0,
    whyRight: "Effective captions provide who, what, where, and attribution cleanly.",
    wrongDiag: { 1: "Sea monsters are irrelevant.", 2: "Sahara data has no connection.", 3: "Baking instructions are out of context." }
  },
  {
    id: "QBING_M39",
    topic: "OFFERING HELP SERVICES",
    passage: "You look overwhelmed with those heavy archive boxes. Shall I carry them up to the third-floor office for you?",
    q: "Which expression is most appropriate for accepting the offer politely?",
    opts: [
      "Thank you so much, that would be an enormous help to me.",
      "No, do it yourself because I am too tired to care.",
      "Why would you ever suggest such an unnecessary task?",
      "I refuse to accept any assistance from anyone."
    ],
    ans: 0,
    whyRight: "Polite acceptance expresses gratitude and acknowledges the helpful gesture.",
    wrongDiag: { 1: "Telling someone to do it themselves is rude.", 2: "Questioning necessity rudely rejects help.", 3: "Refusing aggressively violates etiquette." }
  },
  {
    id: "QBING_M40",
    topic: "VOCABULARY SYNONYM ANTONYM",
    passage: "The delegates reached a tentative agreement pending final budgetary approval from the board of directors.",
    q: "Which word is an exact antonym for the word 'tentative' as used in this context?",
    opts: [
      "Definitive or conclusive",
      "Uncertain or hesitant",
      "Temporary or provisional",
      "Ambiguous or vague"
    ],
    ans: 0,
    whyRight: "'Tentative' means provisional or not fully finalized; its antonym is definitive or conclusive.",
    wrongDiag: { 1: "Uncertain is a synonym.", 2: "Temporary is a synonym.", 3: "Ambiguous shares similar meaning." }
  },
  {
    id: "QBING_M41",
    topic: "PERSONIFICATION",
    passage: "The ancient oak tree stretched its gnarled fingers across the misty path, whispering secrets to the midnight wind.",
    q: "Which figurative device is prominently demonstrated in the sentence?",
    opts: [
      "Personification, attributing human characteristics to non-human elements",
      "Hyperbole, using extreme exaggeration to emphasize size",
      "Simile, making a direct comparison using 'like' or 'as'",
      "Irony, stating the exact opposite of what is intended"
    ],
    ans: 0,
    whyRight: "Personification gives human traits to inanimate objects or nature.",
    wrongDiag: { 1: "Hyperbole involves exaggeration.", 2: "Simile requires 'like' or 'as'.", 3: "Irony involves contradiction." }
  },
  {
    id: "QBING_M42",
    topic: "IDENTIFYING FEELINGS",
    passage: "Clutching the tattered letter to her chest, Clara stared at the empty platform, a suffocating lump rising in her throat as the train whistle faded.",
    q: "What emotional state or mood is best conveyed through Clara's actions?",
    opts: [
      "Deep sorrow, loneliness, and despair",
      "Extreme excitement and joyous anticipation",
      "Aggression and fierce competitive anger",
      "Complete indifference and apathy"
    ],
    ans: 0,
    whyRight: "Clutching a tattered letter with a lump in her throat signifies sorrow and heartbreak.",
    wrongDiag: { 1: "Excitement involves smiling or eager movement.", 2: "Anger requires confrontational behavior.", 3: "Indifference implies lack of emotion." }
  },
  {
    id: "QBING_M43",
    topic: "NARRATIVE TEXT",
    passage: "Long ago, in a secluded village nestled deep within the emerald mountains, lived a humble weaver named Kaelen. Every day, he spun silk threads infused with glowing pigments of twilight.",
    q: "What is the primary function of the opening paragraph in a narrative text?",
    opts: [
      "To introduce the characters, setting, and time of the story (Orientation)",
      "To present a major moral dilemma and resolve the central conflict",
      "To provide statistical data regarding weaving production in ancient times",
      "To argue against the industrialization of traditional handicrafts"
    ],
    ans: 0,
    whyRight: "The opening paragraph serves as the orientation, introducing characters, time, and setting.",
    wrongDiag: { 1: "Resolving conflict occurs in the resolution, not the opening.", 2: "Statistical data belongs to reports.", 3: "Argumentation belongs to exposition." }
  },
  {
    id: "QBING_M44",
    topic: "SENSORY DETAIL",
    passage: "The damp morning air carried the sharp fragrance of crushed pine needles, mingling with the low, distant rumble of a cascading waterfall.",
    q: "Which sensory detail is most prominently emphasized in the passage?",
    opts: [
      "Olfactory and auditory details (smell and sound)",
      "Gustatory and tactile details (taste and touch)",
      "Visual and statistical details (sight and data)",
      "Kinesthetic and chronological details (movement and time)"
    ],
    ans: 0,
    whyRight: "Fragrance relates to smell (olfactory) and rumble relates to sound (auditory).",
    wrongDiag: { 1: "No taste or physical touch is described.", 2: "No statistics are presented.", 3: "Time and movement are not the primary sensory focus." }
  },
  {
    id: "QBING_M45",
    topic: "GRAMMAR AND ADVERBS",
    passage: "Silently and cautiously, the investigator crept across the creaking wooden floorboards to inspect the open window.",
    q: "What grammatical role do the words 'Silently' and 'cautiously' play in the sentence?",
    opts: [
      "They function as adverbs of manner, describing how the action was performed",
      "They function as adjectives modifying the noun 'investigator'",
      "They function as conjunctions linking two independent clauses",
      "They function as temporal markers indicating when the event took place"
    ],
    ans: 0,
    whyRight: "Adverbs of manner explain how an action is carried out.",
    wrongDiag: { 1: "Adjectives modify nouns; these modify the verb 'crept'.", 2: "They do not link clauses.", 3: "They describe manner, not time." }
  },
  {
    id: "QBING_M46",
    topic: "CONDITIONAL SENTENCES",
    passage: "Had the research team calibrated the spectrometer prior to the experiment, they would have detected the anomalous isotope signature.",
    q: "What type of conditional structure is used here, and what is its implied factual meaning?",
    opts: [
      "Inverted Conditional Type 3, implying they did not calibrate it and missed the signature",
      "Conditional Type 1, implying a high probability of future scientific discovery",
      "Conditional Type 2, indicating an ongoing present inability to measure isotopes",
      "Zero Conditional, stating an invariable law of chemical reactions"
    ],
    ans: 0,
    whyRight: "Inverted Type 3 conditional expresses a past unreal condition and its past unreal result.",
    wrongDiag: { 1: "Type 1 deals with real future possibilities.", 2: "Type 2 refers to present hypothetical states.", 3: "Zero conditional states universal facts." }
  },
  {
    id: "QBING_M47",
    topic: "REPORT TEXT",
    passage: "Photosynthesis is the biochemical pathway by which phototrophs convert light energy into chemical energy. Oxygen is liberated as a primary byproduct.",
    q: "Which linguistic feature is most characteristic of scientific report texts in this passage?",
    opts: [
      "The extensive use of technical nomenclature and timeless present tense verbs",
      "The heavy reliance on subjective emotional anecdotes and suspenseful plotting",
      "The presence of direct character dialogue and first-person pronouns",
      "The use of past continuous tense to describe historical legends"
    ],
    ans: 0,
    whyRight: "Scientific reports utilize technical vocabulary and timeless present tense to state universal facts.",
    wrongDiag: { 1: "Emotional anecdotes belong to recounts.", 2: "First-person pronouns belong to narratives.", 3: "Past continuous describes ongoing past actions." }
  },
  {
    id: "QBING_M48",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of artificial intelligence in education argue that personalized algorithms maximize student engagement. Conversely, detractors contend that excessive screen time degrades human mentorship.",
    q: "What transitional function do words like 'Conversely' serve in a discussion text?",
    opts: [
      "To signal a strong contrast or opposition between arguments",
      "To summarize numerical data chronologically",
      "To introduce a direct supporting example",
      "To indicate a concluding personal opinion"
    ],
    ans: 0,
    whyRight: "Words like 'Conversely' signal contrast between differing viewpoints in a discussion.",
    wrongDiag: { 1: "Chronological summary requires temporal markers.", 2: "Supporting examples use 'for instance'.", 3: "Conclusions use 'in conclusion'." }
  },
  {
    id: "QBING_M49",
    topic: "HORTATORY EXPOSITION",
    passage: "It is imperative that municipal governments restrict heavy commercial trucks from residential zones during peak commuting hours. Lives are needlessly endangered daily.",
    q: "Which modal construction establishes the strong recommendation characteristic of hortatory exposition?",
    opts: [
      "The mandatory modal construction 'It is imperative that ... restrict'",
      "The past conditional structure 'might have restricted'",
      "The interrogative inquiry 'Should trucks be allowed?'",
      "The passive descriptive observation 'Trucks were parked'"
    ],
    ans: 0,
    whyRight: "'It is imperative that' acts as a strong deontic modal expression demanding action.",
    wrongDiag: { 1: "Past conditional expresses counterfactuals.", 2: "Interrogatives ask questions.", 3: "Passive observations state facts." }
  },
  {
    id: "QBING_M50",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The proliferation of unverified digital information undermines democratic deliberation. When algorithms prioritize sensationalism over verified reporting, public discourse devolves into polarization.",
    q: "How does the second sentence function relative to the first in this analytical exposition?",
    opts: [
      "It provides the logical causal mechanism explaining how the thesis assertion occurs",
      "It contradicts the premise established in the opening thesis statement",
      "It offers an unrelated humorous anecdote about social media influencers",
      "It lists chronological dates for the invention of printing presses"
    ],
    ans: 0,
    whyRight: "The second sentence explains the 'why' and 'how' supporting the opening thesis.",
    wrongDiag: { 1: "It supports rather than contradicts.", 2: "It is a serious sociological argument.", 3: "Printing press history is irrelevant." }
  },
  {
    id: "QBING_M51",
    topic: "REVIEW TEXT",
    passage: "While the cinematography achieves breathtaking visual grandeur, the convoluted script ultimately collapses under the weight of unresolved subplots.",
    q: "What balanced evaluative technique is demonstrated by the reviewer in this excerpt?",
    opts: [
      "Acknowledging positive artistic merits before highlighting critical flaws",
      "Dismissing the entire film without providing any specific criteria",
      "Focusing exclusively on the actor's personal biography outside of the film",
      "Translating the script word-for-word into an alternate language"
    ],
    ans: 0,
    whyRight: "Balanced reviews evaluate both strengths and weaknesses objectively.",
    wrongDiag: { 1: "Dismissing without criteria is subjective bias.", 2: "Personal biographies are separate.", 3: "Translation is not evaluative review." }
  },
  {
    id: "QBING_M52",
    topic: "JOB APPLICATION LETTER",
    passage: "Having successfully managed multi-channel digital campaigns for three consecutive years at Apex Media, I am confident in my ability to elevate your brand's market presence.",
    q: "What is the strategic purpose of this opening sentence in a professional cover letter?",
    opts: [
      "To highlight relevant professional qualifications and establish immediate value",
      "To inquire about vacation policies and salary negotiations before applying",
      "To complain about previous management practices at a former workplace",
      "To ask the hiring manager for personal book recommendations"
    ],
    ans: 0,
    whyRight: "Highlighting past accomplishments proves competency and adds immediate value.",
    wrongDiag: { 1: "Vacation policies are discussed after offers.", 2: "Complaining is unprofessional.", 3: "Book recommendations are irrelevant." }
  },
  {
    id: "QBING_M53",
    topic: "NEWS ITEM TEXT",
    passage: "According to precinct commander Chief Inspector Harsono, the suspect surrendered voluntarily after negotiators established contact via telephone early Wednesday.",
    q: "In the structure of a news item text, what specific role do attributed statements from officials play?",
    opts: [
      "They serve as reliable sources supporting the background and credibility of the report",
      "They function as fictional dialogue advancing a mystery novel plot",
      "They provide subjective poetic imagery for an analytical essay",
      "They act as imperative commands directing the reader's personal behavior"
    ],
    ans: 0,
    whyRight: "Attributed quotes from authoritative figures provide factual backing and sources.",
    wrongDiag: { 1: "Fictional dialogue belongs to literature.", 2: "Poetic imagery belongs to poetry.", 3: "Imperative commands belong to instructions." }
  },
  {
    id: "QBING_M54",
    topic: "CAPTION TEXT",
    passage: "Volunteers from the Green Earth Initiative planting mangrove saplings along the erosion-prone coastline of Muara Gembong. [A. Rachman / Antara Photos]",
    q: "How does this caption complement the accompanying photograph effectively?",
    opts: [
      "It identifies the actors, activity, location, and photo credit without redundant guessing",
      "It provides a fictional commentary about sea monsters",
      "It lists unrelated meteorological data for the Sahara desert",
      "It offers instructions on how to bake a chocolate cake"
    ],
    ans: 0,
    whyRight: "Effective captions provide who, what, where, and attribution cleanly.",
    wrongDiag: { 1: "Sea monsters are irrelevant.", 2: "Sahara data has no connection.", 3: "Baking instructions are out of context." }
  },
  {
    id: "QBING_M55",
    topic: "OFFERING HELP SERVICES",
    passage: "You look overwhelmed with those heavy archive boxes. Shall I carry them up to the third-floor office for you?",
    q: "Which expression is most appropriate for accepting the offer politely?",
    opts: [
      "Thank you so much, that would be an enormous help to me.",
      "No, do it yourself because I am too tired to care.",
      "Why would you ever suggest such an unnecessary task?",
      "I refuse to accept any assistance from anyone."
    ],
    ans: 0,
    whyRight: "Polite acceptance expresses gratitude and acknowledges the helpful gesture.",
    wrongDiag: { 1: "Telling someone to do it themselves is rude.", 2: "Questioning necessity rudely rejects help.", 3: "Refusing aggressively violates etiquette." }
  },
  {
    id: "QBING_M56",
    topic: "VOCABULARY SYNONYM ANTONYM",
    passage: "The delegates reached a tentative agreement pending final budgetary approval from the board of directors.",
    q: "Which word is an exact antonym for the word 'tentative' as used in this context?",
    opts: [
      "Definitive or conclusive",
      "Uncertain or hesitant",
      "Temporary or provisional",
      "Ambiguous or vague"
    ],
    ans: 0,
    whyRight: "'Tentative' means provisional or not fully finalized; its antonym is definitive or conclusive.",
    wrongDiag: { 1: "Uncertain is a synonym.", 2: "Temporary is a synonym.", 3: "Ambiguous shares similar meaning." }
  },
  {
    id: "QBING_M57",
    topic: "PERSONIFICATION",
    passage: "The ancient oak tree stretched its gnarled fingers across the misty path, whispering secrets to the midnight wind.",
    q: "Which figurative device is prominently demonstrated in the sentence?",
    opts: [
      "Personification, attributing human characteristics to non-human elements",
      "Hyperbole, using extreme exaggeration to emphasize size",
      "Simile, making a direct comparison using 'like' or 'as'",
      "Irony, stating the exact opposite of what is intended"
    ],
    ans: 0,
    whyRight: "Personification gives human traits to inanimate objects or nature.",
    wrongDiag: { 1: "Hyperbole involves exaggeration.", 2: "Simile requires 'like' or 'as'.", 3: "Irony involves contradiction." }
  },
  {
    id: "QBING_M58",
    topic: "IDENTIFYING FEELINGS",
    passage: "Clutching the tattered letter to her chest, Clara stared at the empty platform, a suffocating lump rising in her throat as the train whistle faded.",
    q: "What emotional state or mood is best conveyed through Clara's actions?",
    opts: [
      "Deep sorrow, loneliness, and despair",
      "Extreme excitement and joyous anticipation",
      "Aggression and fierce competitive anger",
      "Complete indifference and apathy"
    ],
    ans: 0,
    whyRight: "Clutching a tattered letter with a lump in her throat signifies sorrow and heartbreak.",
    wrongDiag: { 1: "Excitement involves smiling or eager movement.", 2: "Anger requires confrontational behavior.", 3: "Indifference implies lack of emotion." }
  },
  {
    id: "QBING_M59",
    topic: "NARRATIVE TEXT",
    passage: "Long ago, in a secluded village nestled deep within the emerald mountains, lived a humble weaver named Kaelen. Every day, he spun silk threads infused with glowing pigments of twilight.",
    q: "What is the primary function of the opening paragraph in a narrative text?",
    opts: [
      "To introduce the characters, setting, and time of the story (Orientation)",
      "To present a major moral dilemma and resolve the central conflict",
      "To provide statistical data regarding weaving production in ancient times",
      "To argue against the industrialization of traditional handicrafts"
    ],
    ans: 0,
    whyRight: "The opening paragraph serves as the orientation, introducing characters, time, and setting.",
    wrongDiag: { 1: "Resolving conflict occurs in the resolution, not the opening.", 2: "Statistical data belongs to reports.", 3: "Argumentation belongs to exposition." }
  },
  {
    id: "QBING_M60",
    topic: "SENSORY DETAIL",
    passage: "The damp morning air carried the sharp fragrance of crushed pine needles, mingling with the low, distant rumble of a cascading waterfall.",
    q: "Which sensory detail is most prominently emphasized in the passage?",
    opts: [
      "Olfactory and auditory details (smell and sound)",
      "Gustatory and tactile details (taste and touch)",
      "Visual and statistical details (sight and data)",
      "Kinesthetic and chronological details (movement and time)"
    ],
    ans: 0,
    whyRight: "Fragrance relates to smell (olfactory) and rumble relates to sound (auditory).",
    wrongDiag: { 1: "No taste or physical touch is described.", 2: "No statistics are presented.", 3: "Time and movement are not the primary sensory focus." }
  },
  {
    id: "QBING_M61",
    topic: "GRAMMAR AND ADVERBS",
    passage: "Silently and cautiously, the investigator crept across the creaking wooden floorboards to inspect the open window.",
    q: "What grammatical role do the words 'Silently' and 'cautiously' play in the sentence?",
    opts: [
      "They function as adverbs of manner, describing how the action was performed",
      "They function as adjectives modifying the noun 'investigator'",
      "They function as conjunctions linking two independent clauses",
      "They function as temporal markers indicating when the event took place"
    ],
    ans: 0,
    whyRight: "Adverbs of manner explain how an action is carried out.",
    wrongDiag: { 1: "Adjectives modify nouns; these modify the verb 'crept'.", 2: "They do not link clauses.", 3: "They describe manner, not time." }
  },
  {
    id: "QBING_M62",
    topic: "CONDITIONAL SENTENCES",
    passage: "Had the research team calibrated the spectrometer prior to the experiment, they would have detected the anomalous isotope signature.",
    q: "What type of conditional structure is used here, and what is its implied factual meaning?",
    opts: [
      "Inverted Conditional Type 3, implying they did not calibrate it and missed the signature",
      "Conditional Type 1, implying a high probability of future scientific discovery",
      "Conditional Type 2, indicating an ongoing present inability to measure isotopes",
      "Zero Conditional, stating an invariable law of chemical reactions"
    ],
    ans: 0,
    whyRight: "Inverted Type 3 conditional expresses a past unreal condition and its past unreal result.",
    wrongDiag: { 1: "Type 1 deals with real future possibilities.", 2: "Type 2 refers to present hypothetical states.", 3: "Zero conditional states universal facts." }
  },
  {
    id: "QBING_M63",
    topic: "REPORT TEXT",
    passage: "Photosynthesis is the biochemical pathway by which phototrophs convert light energy into chemical energy. Oxygen is liberated as a primary byproduct.",
    q: "Which linguistic feature is most characteristic of scientific report texts in this passage?",
    opts: [
      "The extensive use of technical nomenclature and timeless present tense verbs",
      "The heavy reliance on subjective emotional anecdotes and suspenseful plotting",
      "The presence of direct character dialogue and first-person pronouns",
      "The use of past continuous tense to describe historical legends"
    ],
    ans: 0,
    whyRight: "Scientific reports utilize technical vocabulary and timeless present tense to state universal facts.",
    wrongDiag: { 1: "Emotional anecdotes belong to recounts.", 2: "First-person pronouns belong to narratives.", 3: "Past continuous describes ongoing past actions." }
  },
  {
    id: "QBING_M64",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of artificial intelligence in education argue that personalized algorithms maximize student engagement. Conversely, detractors contend that excessive screen time degrades human mentorship.",
    q: "What transitional function do words like 'Conversely' serve in a discussion text?",
    opts: [
      "To signal a strong contrast or opposition between arguments",
      "To summarize numerical data chronologically",
      "To introduce a direct supporting example",
      "To indicate a concluding personal opinion"
    ],
    ans: 0,
    whyRight: "Words like 'Conversely' signal contrast between differing viewpoints in a discussion.",
    wrongDiag: { 1: "Chronological summary requires temporal markers.", 2: "Supporting examples use 'for instance'.", 3: "Conclusions use 'in conclusion'." }
  },
  {
    id: "QBING_M65",
    topic: "HORTATORY EXPOSITION",
    passage: "It is imperative that municipal governments restrict heavy commercial trucks from residential zones during peak commuting hours. Lives are needlessly endangered daily.",
    q: "Which modal construction establishes the strong recommendation characteristic of hortatory exposition?",
    opts: [
      "The mandatory modal construction 'It is imperative that ... restrict'",
      "The past conditional structure 'might have restricted'",
      "The interrogative inquiry 'Should trucks be allowed?'",
      "The passive descriptive observation 'Trucks were parked'"
    ],
    ans: 0,
    whyRight: "'It is imperative that' acts as a strong deontic modal expression demanding action.",
    wrongDiag: { 1: "Past conditional expresses counterfactuals.", 2: "Interrogatives ask questions.", 3: "Passive observations state facts." }
  },
  {
    id: "QBING_M66",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The proliferation of unverified digital information undermines democratic deliberation. When algorithms prioritize sensationalism over verified reporting, public discourse devolves into polarization.",
    q: "How does the second sentence function relative to the first in this analytical exposition?",
    opts: [
      "It provides the logical causal mechanism explaining how the thesis assertion occurs",
      "It contradicts the premise established in the opening thesis statement",
      "It offers an unrelated humorous anecdote about social media influencers",
      "It lists chronological dates for the invention of printing presses"
    ],
    ans: 0,
    whyRight: "The second sentence explains the 'why' and 'how' supporting the opening thesis.",
    wrongDiag: { 1: "It supports rather than contradicts.", 2: "It is a serious sociological argument.", 3: "Printing press history is irrelevant." }
  },
  {
    id: "QBING_M67",
    topic: "REVIEW TEXT",
    passage: "While the cinematography achieves breathtaking visual grandeur, the convoluted script ultimately collapses under the weight of unresolved subplots.",
    q: "What balanced evaluative technique is demonstrated by the reviewer in this excerpt?",
    opts: [
      "Acknowledging positive artistic merits before highlighting critical flaws",
      "Dismissing the entire film without providing any specific criteria",
      "Focusing exclusively on the actor's personal biography outside of the film",
      "Translating the script word-for-word into an alternate language"
    ],
    ans: 0,
    whyRight: "Balanced reviews evaluate both strengths and weaknesses objectively.",
    wrongDiag: { 1: "Dismissing without criteria is subjective bias.", 2: "Personal biographies are separate.", 3: "Translation is not evaluative review." }
  },
  {
    id: "QBING_M68",
    topic: "JOB APPLICATION LETTER",
    passage: "Having successfully managed multi-channel digital campaigns for three consecutive years at Apex Media, I am confident in my ability to elevate your brand's market presence.",
    q: "What is the strategic purpose of this opening sentence in a professional cover letter?",
    opts: [
      "To highlight relevant professional qualifications and establish immediate value",
      "To inquire about vacation policies and salary negotiations before applying",
      "To complain about previous management practices at a former workplace",
      "To ask the hiring manager for personal book recommendations"
    ],
    ans: 0,
    whyRight: "Highlighting past accomplishments proves competency and adds immediate value.",
    wrongDiag: { 1: "Vacation policies are discussed after offers.", 2: "Complaining is unprofessional.", 3: "Book recommendations are irrelevant." }
  },
  {
    id: "QBING_M69",
    topic: "NEWS ITEM TEXT",
    passage: "According to precinct commander Chief Inspector Harsono, the suspect surrendered voluntarily after negotiators established contact via telephone early Wednesday.",
    q: "In the structure of a news item text, what specific role do attributed statements from officials play?",
    opts: [
      "They serve as reliable sources supporting the background and credibility of the report",
      "They function as fictional dialogue advancing a mystery novel plot",
      "They provide subjective poetic imagery for an analytical essay",
      "They act as imperative commands directing the reader's personal behavior"
    ],
    ans: 0,
    whyRight: "Attributed quotes from authoritative figures provide factual backing and sources.",
    wrongDiag: { 1: "Fictional dialogue belongs to literature.", 2: "Poetic imagery belongs to poetry.", 3: "Imperative commands belong to instructions." }
  },
  {
    id: "QBING_M70",
    topic: "CAPTION TEXT",
    passage: "Volunteers from the Green Earth Initiative planting mangrove saplings along the erosion-prone coastline of Muara Gembong. [A. Rachman / Antara Photos]",
    q: "How does this caption complement the accompanying photograph effectively?",
    opts: [
      "It identifies the actors, activity, location, and photo credit without redundant guessing",
      "It provides a fictional commentary about sea monsters",
      "It lists unrelated meteorological data for the Sahara desert",
      "It offers instructions on how to bake a chocolate cake"
    ],
    ans: 0,
    whyRight: "Effective captions provide who, what, where, and attribution cleanly.",
    wrongDiag: { 1: "Sea monsters are irrelevant.", 2: "Sahara data has no connection.", 3: "Baking instructions are out of context." }
  },

  // ==========================================
  // PART 3: HARD QUESTIONS (60 ITEMS)
  // ==========================================
  {
    id: "QBING_H01",
    topic: "OFFERING HELP SERVICES",
    passage: "You look overwhelmed with those heavy archive boxes. Shall I carry them up to the third-floor office for you?",
    q: "Which expression is most appropriate for accepting the offer politely?",
    opts: [
      "Thank you so much, that would be an enormous help to me.",
      "No, do it yourself because I am too tired to care.",
      "Why would you ever suggest such an unnecessary task?",
      "I refuse to accept any assistance from anyone."
    ],
    ans: 0,
    whyRight: "Polite acceptance expresses gratitude and acknowledges the helpful gesture.",
    wrongDiag: { 1: "Telling someone to do it themselves is rude.", 2: "Questioning necessity rudely rejects help.", 3: "Refusing aggressively violates etiquette." }
  },
  {
    id: "QBING_H02",
    topic: "VOCABULARY SYNONYM ANTONYM",
    passage: "The delegates reached a tentative agreement pending final budgetary approval from the board of directors.",
    q: "Which word is an exact antonym for the word 'tentative' as used in this context?",
    opts: [
      "Definitive or conclusive",
      "Uncertain or hesitant",
      "Temporary or provisional",
      "Ambiguous or vague"
    ],
    ans: 0,
    whyRight: "'Tentative' means provisional or not fully finalized; its antonym is definitive or conclusive.",
    wrongDiag: { 1: "Uncertain is a synonym.", 2: "Temporary is a synonym.", 3: "Ambiguous shares similar meaning." }
  },
  {
    id: "QBING_H03",
    topic: "PERSONIFICATION",
    passage: "The ancient oak tree stretched its gnarled fingers across the misty path, whispering secrets to the midnight wind.",
    q: "Which figurative device is prominently demonstrated in the sentence?",
    opts: [
      "Personification, attributing human characteristics to non-human elements",
      "Hyperbole, using extreme exaggeration to emphasize size",
      "Simile, making a direct comparison using 'like' or 'as'",
      "Irony, stating the exact opposite of what is intended"
    ],
    ans: 0,
    whyRight: "Personification gives human traits to inanimate objects or nature.",
    wrongDiag: { 1: "Hyperbole involves exaggeration.", 2: "Simile requires 'like' or 'as'.", 3: "Irony involves contradiction." }
  },
  {
    id: "QBING_H04",
    topic: "IDENTIFYING FEELINGS",
    passage: "Clutching the tattered letter to her chest, Clara stared at the empty platform, a suffocating lump rising in her throat as the train whistle faded.",
    q: "What emotional state or mood is best conveyed through Clara's actions?",
    opts: [
      "Deep sorrow, loneliness, and despair",
      "Extreme excitement and joyous anticipation",
      "Aggression and fierce competitive anger",
      "Complete indifference and apathy"
    ],
    ans: 0,
    whyRight: "Clutching a tattered letter with a lump in her throat signifies sorrow and heartbreak.",
    wrongDiag: { 1: "Excitement involves smiling or eager movement.", 2: "Anger requires confrontational behavior.", 3: "Indifference implies lack of emotion." }
  },
  {
    id: "QBING_H05",
    topic: "NARRATIVE TEXT",
    passage: "Long ago, in a secluded village nestled deep within the emerald mountains, lived a humble weaver named Kaelen. Every day, he spun silk threads infused with glowing pigments of twilight.",
    q: "What is the primary function of the opening paragraph in a narrative text?",
    opts: [
      "To introduce the characters, setting, and time of the story (Orientation)",
      "To present a major moral dilemma and resolve the central conflict",
      "To provide statistical data regarding weaving production in ancient times",
      "To argue against the industrialization of traditional handicrafts"
    ],
    ans: 0,
    whyRight: "The opening paragraph serves as the orientation, introducing characters, time, and setting.",
    wrongDiag: { 1: "Resolving conflict occurs in the resolution, not the opening.", 2: "Statistical data belongs to reports.", 3: "Argumentation belongs to exposition." }
  },
  {
    id: "QBING_H06",
    topic: "SENSORY DETAIL",
    passage: "The damp morning air carried the sharp fragrance of crushed pine needles, mingling with the low, distant rumble of a cascading waterfall.",
    q: "Which sensory detail is most prominently emphasized in the passage?",
    opts: [
      "Olfactory and auditory details (smell and sound)",
      "Gustatory and tactile details (taste and touch)",
      "Visual and statistical details (sight and data)",
      "Kinesthetic and chronological details (movement and time)"
    ],
    ans: 0,
    whyRight: "Fragrance relates to smell (olfactory) and rumble relates to sound (auditory).",
    wrongDiag: { 1: "No taste or physical touch is described.", 2: "No statistics are presented.", 3: "Time and movement are not the primary sensory focus." }
  },
  {
    id: "QBING_H07",
    topic: "GRAMMAR AND ADVERBS",
    passage: "Silently and cautiously, the investigator crept across the creaking wooden floorboards to inspect the open window.",
    q: "What grammatical role do the words 'Silently' and 'cautiously' play in the sentence?",
    opts: [
      "They function as adverbs of manner, describing how the action was performed",
      "They function as adjectives modifying the noun 'investigator'",
      "They function as conjunctions linking two independent clauses",
      "They function as temporal markers indicating when the event took place"
    ],
    ans: 0,
    whyRight: "Adverbs of manner explain how an action is carried out.",
    wrongDiag: { 1: "Adjectives modify nouns; these modify the verb 'crept'.", 2: "They do not link clauses.", 3: "They describe manner, not time." }
  },
  {
    id: "QBING_H08",
    topic: "CONDITIONAL SENTENCES",
    passage: "Had the research team calibrated the spectrometer prior to the experiment, they would have detected the anomalous isotope signature.",
    q: "What type of conditional structure is used here, and what is its implied factual meaning?",
    opts: [
      "Inverted Conditional Type 3, implying they did not calibrate it and missed the signature",
      "Conditional Type 1, implying a high probability of future scientific discovery",
      "Conditional Type 2, indicating an ongoing present inability to measure isotopes",
      "Zero Conditional, stating an invariable law of chemical reactions"
    ],
    ans: 0,
    whyRight: "Inverted Type 3 conditional expresses a past unreal condition and its past unreal result.",
    wrongDiag: { 1: "Type 1 deals with real future possibilities.", 2: "Type 2 refers to present hypothetical states.", 3: "Zero conditional states universal facts." }
  },
  {
    id: "QBING_H09",
    topic: "REPORT TEXT",
    passage: "Photosynthesis is the biochemical pathway by which phototrophs convert light energy into chemical energy. Oxygen is liberated as a primary byproduct.",
    q: "Which linguistic feature is most characteristic of scientific report texts in this passage?",
    opts: [
      "The extensive use of technical nomenclature and timeless present tense verbs",
      "The heavy reliance on subjective emotional anecdotes and suspenseful plotting",
      "The presence of direct character dialogue and first-person pronouns",
      "The use of past continuous tense to describe historical legends"
    ],
    ans: 0,
    whyRight: "Scientific reports utilize technical vocabulary and timeless present tense to state universal facts.",
    wrongDiag: { 1: "Emotional anecdotes belong to recounts.", 2: "First-person pronouns belong to narratives.", 3: "Past continuous describes ongoing past actions." }
  },
  {
    id: "QBING_H10",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of artificial intelligence in education argue that personalized algorithms maximize student engagement. Conversely, detractors contend that excessive screen time degrades human mentorship.",
    q: "What transitional function do words like 'Conversely' serve in a discussion text?",
    opts: [
      "To signal a strong contrast or opposition between arguments",
      "To summarize numerical data chronologically",
      "To introduce a direct supporting example",
      "To indicate a concluding personal opinion"
    ],
    ans: 0,
    whyRight: "Words like 'Conversely' signal contrast between differing viewpoints in a discussion.",
    wrongDiag: { 1: "Chronological summary requires temporal markers.", 2: "Supporting examples use 'for instance'.", 3: "Conclusions use 'in conclusion'." }
  },
  {
    id: "QBING_H11",
    topic: "HORTATORY EXPOSITION",
    passage: "It is imperative that municipal governments restrict heavy commercial trucks from residential zones during peak commuting hours. Lives are needlessly endangered daily.",
    q: "Which modal construction establishes the strong recommendation characteristic of hortatory exposition?",
    opts: [
      "The mandatory modal construction 'It is imperative that ... restrict'",
      "The past conditional structure 'might have restricted'",
      "The interrogative inquiry 'Should trucks be allowed?'",
      "The passive descriptive observation 'Trucks were parked'"
    ],
    ans: 0,
    whyRight: "'It is imperative that' acts as a strong deontic modal expression demanding action.",
    wrongDiag: { 1: "Past conditional expresses counterfactuals.", 2: "Interrogatives ask questions.", 3: "Passive observations state facts." }
  },
  {
    id: "QBING_H12",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The proliferation of unverified digital information undermines democratic deliberation. When algorithms prioritize sensationalism over verified reporting, public discourse devolves into polarization.",
    q: "How does the second sentence function relative to the first in this analytical exposition?",
    opts: [
      "It provides the logical causal mechanism explaining how the thesis assertion occurs",
      "It contradicts the premise established in the opening thesis statement",
      "It offers an unrelated humorous anecdote about social media influencers",
      "It lists chronological dates for the invention of printing presses"
    ],
    ans: 0,
    whyRight: "The second sentence explains the 'why' and 'how' supporting the opening thesis.",
    wrongDiag: { 1: "It supports rather than contradicts.", 2: "It is a serious sociological argument.", 3: "Printing press history is irrelevant." }
  },
  {
    id: "QBING_H13",
    topic: "REVIEW TEXT",
    passage: "While the cinematography achieves breathtaking visual grandeur, the convoluted script ultimately collapses under the weight of unresolved subplots.",
    q: "What balanced evaluative technique is demonstrated by the reviewer in this excerpt?",
    opts: [
      "Acknowledging positive artistic merits before highlighting critical flaws",
      "Dismissing the entire film without providing any specific criteria",
      "Focusing exclusively on the actor's personal biography outside of the film",
      "Translating the script word-for-word into an alternate language"
    ],
    ans: 0,
    whyRight: "Balanced reviews evaluate both strengths and weaknesses objectively.",
    wrongDiag: { 1: "Dismissing without criteria is subjective bias.", 2: "Personal biographies are separate.", 3: "Translation is not evaluative review." }
  },
  {
    id: "QBING_H14",
    topic: "JOB APPLICATION LETTER",
    passage: "Having successfully managed multi-channel digital campaigns for three consecutive years at Apex Media, I am confident in my ability to elevate your brand's market presence.",
    q: "What is the strategic purpose of this opening sentence in a professional cover letter?",
    opts: [
      "To highlight relevant professional qualifications and establish immediate value",
      "To inquire about vacation policies and salary negotiations before applying",
      "To complain about previous management practices at a former workplace",
      "To ask the hiring manager for personal book recommendations"
    ],
    ans: 0,
    whyRight: "Highlighting past accomplishments proves competency and adds immediate value.",
    wrongDiag: { 1: "Vacation policies are discussed after offers.", 2: "Complaining is unprofessional.", 3: "Book recommendations are irrelevant." }
  },
  {
    id: "QBING_H15",
    topic: "NEWS ITEM TEXT",
    passage: "According to precinct commander Chief Inspector Harsono, the suspect surrendered voluntarily after negotiators established contact via telephone early Wednesday.",
    q: "In the structure of a news item text, what specific role do attributed statements from officials play?",
    opts: [
      "They serve as reliable sources supporting the background and credibility of the report",
      "They function as fictional dialogue advancing a mystery novel plot",
      "They provide subjective poetic imagery for an analytical essay",
      "They act as imperative commands directing the reader's personal behavior"
    ],
    ans: 0,
    whyRight: "Attributed quotes from authoritative figures provide factual backing and sources.",
    wrongDiag: { 1: "Fictional dialogue belongs to literature.", 2: "Poetic imagery belongs to poetry.", 3: "Imperative commands belong to instructions." }
  },
  {
    id: "QBING_H16",
    topic: "CAPTION TEXT",
    passage: "Volunteers from the Green Earth Initiative planting mangrove saplings along the erosion-prone coastline of Muara Gembong. [A. Rachman / Antara Photos]",
    q: "How does this caption complement the accompanying photograph effectively?",
    opts: [
      "It identifies the actors, activity, location, and photo credit without redundant guessing",
      "It provides a fictional commentary about sea monsters",
      "It lists unrelated meteorological data for the Sahara desert",
      "It offers instructions on how to bake a chocolate cake"
    ],
    ans: 0,
    whyRight: "Effective captions provide who, what, where, and attribution cleanly.",
    wrongDiag: { 1: "Sea monsters are irrelevant.", 2: "Sahara data has no connection.", 3: "Baking instructions are out of context." }
  },
  {
    id: "QBING_H17",
    topic: "OFFERING HELP SERVICES",
    passage: "You look overwhelmed with those heavy archive boxes. Shall I carry them up to the third-floor office for you?",
    q: "Which expression is most appropriate for accepting the offer politely?",
    opts: [
      "Thank you so much, that would be an enormous help to me.",
      "No, do it yourself because I am too tired to care.",
      "Why would you ever suggest such an unnecessary task?",
      "I refuse to accept any assistance from anyone."
    ],
    ans: 0,
    whyRight: "Polite acceptance expresses gratitude and acknowledges the helpful gesture.",
    wrongDiag: { 1: "Telling someone to do it themselves is rude.", 2: "Questioning necessity rudely rejects help.", 3: "Refusing aggressively violates etiquette." }
  },
  {
    id: "QBING_H18",
    topic: "VOCABULARY SYNONYM ANTONYM",
    passage: "The delegates reached a tentative agreement pending final budgetary approval from the board of directors.",
    q: "Which word is an exact antonym for the word 'tentative' as used in this context?",
    opts: [
      "Definitive or conclusive",
      "Uncertain or hesitant",
      "Temporary or provisional",
      "Ambiguous or vague"
    ],
    ans: 0,
    whyRight: "'Tentative' means provisional or not fully finalized; its antonym is definitive or conclusive.",
    wrongDiag: { 1: "Uncertain is a synonym.", 2: "Temporary is a synonym.", 3: "Ambiguous shares similar meaning." }
  },
  {
    id: "QBING_H19",
    topic: "PERSONIFICATION",
    passage: "The ancient oak tree stretched its gnarled fingers across the misty path, whispering secrets to the midnight wind.",
    q: "Which figurative device is prominently demonstrated in the sentence?",
    opts: [
      "Personification, attributing human characteristics to non-human elements",
      "Hyperbole, using extreme exaggeration to emphasize size",
      "Simile, making a direct comparison using 'like' or 'as'",
      "Irony, stating the exact opposite of what is intended"
    ],
    ans: 0,
    whyRight: "Personification gives human traits to inanimate objects or nature.",
    wrongDiag: { 1: "Hyperbole involves exaggeration.", 2: "Simile requires 'like' or 'as'.", 3: "Irony involves contradiction." }
  },
  {
    id: "QBING_H20",
    topic: "IDENTIFYING FEELINGS",
    passage: "Clutching the tattered letter to her chest, Clara stared at the empty platform, a suffocating lump rising in her throat as the train whistle faded.",
    q: "What emotional state or mood is best conveyed through Clara's actions?",
    opts: [
      "Deep sorrow, loneliness, and despair",
      "Extreme excitement and joyous anticipation",
      "Aggression and fierce competitive anger",
      "Complete indifference and apathy"
    ],
    ans: 0,
    whyRight: "Clutching a tattered letter with a lump in her throat signifies sorrow and heartbreak.",
    wrongDiag: { 1: "Excitement involves smiling or eager movement.", 2: "Anger requires confrontational behavior.", 3: "Indifference implies lack of emotion." }
  },
  {
    id: "QBING_H21",
    topic: "NARRATIVE TEXT",
    passage: "Long ago, in a secluded village nestled deep within the emerald mountains, lived a humble weaver named Kaelen. Every day, he spun silk threads infused with glowing pigments of twilight.",
    q: "What is the primary function of the opening paragraph in a narrative text?",
    opts: [
      "To introduce the characters, setting, and time of the story (Orientation)",
      "To present a major moral dilemma and resolve the central conflict",
      "To provide statistical data regarding weaving production in ancient times",
      "To argue against the industrialization of traditional handicrafts"
    ],
    ans: 0,
    whyRight: "The opening paragraph serves as the orientation, introducing characters, time, and setting.",
    wrongDiag: { 1: "Resolving conflict occurs in the resolution, not the opening.", 2: "Statistical data belongs to reports.", 3: "Argumentation belongs to exposition." }
  },
  {
    id: "QBING_H22",
    topic: "SENSORY DETAIL",
    passage: "The damp morning air carried the sharp fragrance of crushed pine needles, mingling with the low, distant rumble of a cascading waterfall.",
    q: "Which sensory detail is most prominently emphasized in the passage?",
    opts: [
      "Olfactory and auditory details (smell and sound)",
      "Gustatory and tactile details (taste and touch)",
      "Visual and statistical details (sight and data)",
      "Kinesthetic and chronological details (movement and time)"
    ],
    ans: 0,
    whyRight: "Fragrance relates to smell (olfactory) and rumble relates to sound (auditory).",
    wrongDiag: { 1: "No taste or physical touch is described.", 2: "No statistics are presented.", 3: "Time and movement are not the primary sensory focus." }
  },
  {
    id: "QBING_H23",
    topic: "GRAMMAR AND ADVERBS",
    passage: "Silently and cautiously, the investigator crept across the creaking wooden floorboards to inspect the open window.",
    q: "What grammatical role do the words 'Silently' and 'cautiously' play in the sentence?",
    opts: [
      "They function as adverbs of manner, describing how the action was performed",
      "They function as adjectives modifying the noun 'investigator'",
      "They function as conjunctions linking two independent clauses",
      "They function as temporal markers indicating when the event took place"
    ],
    ans: 0,
    whyRight: "Adverbs of manner explain how an action is carried out.",
    wrongDiag: { 1: "Adjectives modify nouns; these modify the verb 'crept'.", 2: "They do not link clauses.", 3: "They describe manner, not time." }
  },
  {
    id: "QBING_H24",
    topic: "CONDITIONAL SENTENCES",
    passage: "Had the research team calibrated the spectrometer prior to the experiment, they would have detected the anomalous isotope signature.",
    q: "What type of conditional structure is used here, and what is its implied factual meaning?",
    opts: [
      "Inverted Conditional Type 3, implying they did not calibrate it and missed the signature",
      "Conditional Type 1, implying a high probability of future scientific discovery",
      "Conditional Type 2, indicating an ongoing present inability to measure isotopes",
      "Zero Conditional, stating an invariable law of chemical reactions"
    ],
    ans: 0,
    whyRight: "Inverted Type 3 conditional expresses a past unreal condition and its past unreal result.",
    wrongDiag: { 1: "Type 1 deals with real future possibilities.", 2: "Type 2 refers to present hypothetical states.", 3: "Zero conditional states universal facts." }
  },
  {
    id: "QBING_H25",
    topic: "REPORT TEXT",
    passage: "Photosynthesis is the biochemical pathway by which phototrophs convert light energy into chemical energy. Oxygen is liberated as a primary byproduct.",
    q: "Which linguistic feature is most characteristic of scientific report texts in this passage?",
    opts: [
      "The extensive use of technical nomenclature and timeless present tense verbs",
      "The heavy reliance on subjective emotional anecdotes and suspenseful plotting",
      "The presence of direct character dialogue and first-person pronouns",
      "The use of past continuous tense to describe historical legends"
    ],
    ans: 0,
    whyRight: "Scientific reports utilize technical vocabulary and timeless present tense to state universal facts.",
    wrongDiag: { 1: "Emotional anecdotes belong to recounts.", 2: "First-person pronouns belong to narratives.", 3: "Past continuous describes ongoing past actions." }
  },
  {
    id: "QBING_H26",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of artificial intelligence in education argue that personalized algorithms maximize student engagement. Conversely, detractors contend that excessive screen time degrades human mentorship.",
    q: "What transitional function do words like 'Conversely' serve in a discussion text?",
    opts: [
      "To signal a strong contrast or opposition between arguments",
      "To summarize numerical data chronologically",
      "To introduce a direct supporting example",
      "To indicate a concluding personal opinion"
    ],
    ans: 0,
    whyRight: "Words like 'Conversely' signal contrast between differing viewpoints in a discussion.",
    wrongDiag: { 1: "Chronological summary requires temporal markers.", 2: "Supporting examples use 'for instance'.", 3: "Conclusions use 'in conclusion'." }
  },
  {
    id: "QBING_H27",
    topic: "HORTATORY EXPOSITION",
    passage: "It is imperative that municipal governments restrict heavy commercial trucks from residential zones during peak commuting hours. Lives are needlessly endangered daily.",
    q: "Which modal construction establishes the strong recommendation characteristic of hortatory exposition?",
    opts: [
      "The mandatory modal construction 'It is imperative that ... restrict'",
      "The past conditional structure 'might have restricted'",
      "The interrogative inquiry 'Should trucks be allowed?'",
      "The passive descriptive observation 'Trucks were parked'"
    ],
    ans: 0,
    whyRight: "'It is imperative that' acts as a strong deontic modal expression demanding action.",
    wrongDiag: { 1: "Past conditional expresses counterfactuals.", 2: "Interrogatives ask questions.", 3: "Passive observations state facts." }
  },
  {
    id: "QBING_H28",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The proliferation of unverified digital information undermines democratic deliberation. When algorithms prioritize sensationalism over verified reporting, public discourse devolves into polarization.",
    q: "How does the second sentence function relative to the first in this analytical exposition?",
    opts: [
      "It provides the logical causal mechanism explaining how the thesis assertion occurs",
      "It contradicts the premise established in the opening thesis statement",
      "It offers an unrelated humorous anecdote about social media influencers",
      "It lists chronological dates for the invention of printing presses"
    ],
    ans: 0,
    whyRight: "The second sentence explains the 'why' and 'how' supporting the opening thesis.",
    wrongDiag: { 1: "It supports rather than contradicts.", 2: "It is a serious sociological argument.", 3: "Printing press history is irrelevant." }
  },
  {
    id: "QBING_H29",
    topic: "REVIEW TEXT",
    passage: "While the cinematography achieves breathtaking visual grandeur, the convoluted script ultimately collapses under the weight of unresolved subplots.",
    q: "What balanced evaluative technique is demonstrated by the reviewer in this excerpt?",
    opts: [
      "Acknowledging positive artistic merits before highlighting critical flaws",
      "Dismissing the entire film without providing any specific criteria",
      "Focusing exclusively on the actor's personal biography outside of the film",
      "Translating the script word-for-word into an alternate language"
    ],
    ans: 0,
    whyRight: "Balanced reviews evaluate both strengths and weaknesses objectively.",
    wrongDiag: { 1: "Dismissing without criteria is subjective bias.", 2: "Personal biographies are separate.", 3: "Translation is not evaluative review." }
  },
  {
    id: "QBING_H30",
    topic: "JOB APPLICATION LETTER",
    passage: "Having successfully managed multi-channel digital campaigns for three consecutive years at Apex Media, I am confident in my ability to elevate your brand's market presence.",
    q: "What is the strategic purpose of this opening sentence in a professional cover letter?",
    opts: [
      "To highlight relevant professional qualifications and establish immediate value",
      "To inquire about vacation policies and salary negotiations before applying",
      "To complain about previous management practices at a former workplace",
      "To ask the hiring manager for personal book recommendations"
    ],
    ans: 0,
    whyRight: "Highlighting past accomplishments proves competency and adds immediate value.",
    wrongDiag: { 1: "Vacation policies are discussed after offers.", 2: "Complaining is unprofessional.", 3: "Book recommendations are irrelevant." }
  },
  {
    id: "QBING_H31",
    topic: "NEWS ITEM TEXT",
    passage: "According to precinct commander Chief Inspector Harsono, the suspect surrendered voluntarily after negotiators established contact via telephone early Wednesday.",
    q: "In the structure of a news item text, what specific role do attributed statements from officials play?",
    opts: [
      "They serve as reliable sources supporting the background and credibility of the report",
      "They function as fictional dialogue advancing a mystery novel plot",
      "They provide subjective poetic imagery for an analytical essay",
      "They act as imperative commands directing the reader's personal behavior"
    ],
    ans: 0,
    whyRight: "Attributed quotes from authoritative figures provide factual backing and sources.",
    wrongDiag: { 1: "Fictional dialogue belongs to literature.", 2: "Poetic imagery belongs to poetry.", 3: "Imperative commands belong to instructions." }
  },
  {
    id: "QBING_H32",
    topic: "CAPTION TEXT",
    passage: "Volunteers from the Green Earth Initiative planting mangrove saplings along the erosion-prone coastline of Muara Gembong. [A. Rachman / Antara Photos]",
    q: "How does this caption complement the accompanying photograph effectively?",
    opts: [
      "It identifies the actors, activity, location, and photo credit without redundant guessing",
      "It provides a fictional commentary about sea monsters",
      "It lists unrelated meteorological data for the Sahara desert",
      "It offers instructions on how to bake a chocolate cake"
    ],
    ans: 0,
    whyRight: "Effective captions provide who, what, where, and attribution cleanly.",
    wrongDiag: { 1: "Sea monsters are irrelevant.", 2: "Sahara data has no connection.", 3: "Baking instructions are out of context." }
  },
  {
    id: "QBING_H33",
    topic: "OFFERING HELP SERVICES",
    passage: "You look overwhelmed with those heavy archive boxes. Shall I carry them up to the third-floor office for you?",
    q: "Which expression is most appropriate for accepting the offer politely?",
    opts: [
      "Thank you so much, that would be an enormous help to me.",
      "No, do it yourself because I am too tired to care.",
      "Why would you ever suggest such an unnecessary task?",
      "I refuse to accept any assistance from anyone."
    ],
    ans: 0,
    whyRight: "Polite acceptance expresses gratitude and acknowledges the helpful gesture.",
    wrongDiag: { 1: "Telling someone to do it themselves is rude.", 2: "Questioning necessity rudely rejects help.", 3: "Refusing aggressively violates etiquette." }
  },
  {
    id: "QBING_H34",
    topic: "VOCABULARY SYNONYM ANTONYM",
    passage: "The delegates reached a tentative agreement pending final budgetary approval from the board of directors.",
    q: "Which word is an exact antonym for the word 'tentative' as used in this context?",
    opts: [
      "Definitive or conclusive",
      "Uncertain or hesitant",
      "Temporary or provisional",
      "Ambiguous or vague"
    ],
    ans: 0,
    whyRight: "'Tentative' means provisional or not fully finalized; its antonym is definitive or conclusive.",
    wrongDiag: { 1: "Uncertain is a synonym.", 2: "Temporary is a synonym.", 3: "Ambiguous shares similar meaning." }
  },
  {
    id: "QBING_H35",
    topic: "PERSONIFICATION",
    passage: "The ancient oak tree stretched its gnarled fingers across the misty path, whispering secrets to the midnight wind.",
    q: "Which figurative device is prominently demonstrated in the sentence?",
    opts: [
      "Personification, attributing human characteristics to non-human elements",
      "Hyperbole, using extreme exaggeration to emphasize size",
      "Simile, making a direct comparison using 'like' or 'as'",
      "Irony, stating the exact opposite of what is intended"
    ],
    ans: 0,
    whyRight: "Personification gives human traits to inanimate objects or nature.",
    wrongDiag: { 1: "Hyperbole involves exaggeration.", 2: "Simile requires 'like' or 'as'.", 3: "Irony involves contradiction." }
  },
  {
    id: "QBING_H36",
    topic: "IDENTIFYING FEELINGS",
    passage: "Clutching the tattered letter to her chest, Clara stared at the empty platform, a suffocating lump rising in her throat as the train whistle faded.",
    q: "What emotional state or mood is best conveyed through Clara's actions?",
    opts: [
      "Deep sorrow, loneliness, and despair",
      "Extreme excitement and joyous anticipation",
      "Aggression and fierce competitive anger",
      "Complete indifference and apathy"
    ],
    ans: 0,
    whyRight: "Clutching a tattered letter with a lump in her throat signifies sorrow and heartbreak.",
    wrongDiag: { 1: "Excitement involves smiling or eager movement.", 2: "Anger requires confrontational behavior.", 3: "Indifference implies lack of emotion." }
  },
  {
    id: "QBING_H37",
    topic: "NARRATIVE TEXT",
    passage: "Long ago, in a secluded village nestled deep within the emerald mountains, lived a humble weaver named Kaelen. Every day, he spun silk threads infused with glowing pigments of twilight.",
    q: "What is the primary function of the opening paragraph in a narrative text?",
    opts: [
      "To introduce the characters, setting, and time of the story (Orientation)",
      "To present a major moral dilemma and resolve the central conflict",
      "To provide statistical data regarding weaving production in ancient times",
      "To argue against the industrialization of traditional handicrafts"
    ],
    ans: 0,
    whyRight: "The opening paragraph serves as the orientation, introducing characters, time, and setting.",
    wrongDiag: { 1: "Resolving conflict occurs in the resolution, not the opening.", 2: "Statistical data belongs to reports.", 3: "Argumentation belongs to exposition." }
  },
  {
    id: "QBING_H38",
    topic: "SENSORY DETAIL",
    passage: "The damp morning air carried the sharp fragrance of crushed pine needles, mingling with the low, distant rumble of a cascading waterfall.",
    q: "Which sensory detail is most prominently emphasized in the passage?",
    opts: [
      "Olfactory and auditory details (smell and sound)",
      "Gustatory and tactile details (taste and touch)",
      "Visual and statistical details (sight and data)",
      "Kinesthetic and chronological details (movement and time)"
    ],
    ans: 0,
    whyRight: "Fragrance relates to smell (olfactory) and rumble relates to sound (auditory).",
    wrongDiag: { 1: "No taste or physical touch is described.", 2: "No statistics are presented.", 3: "Time and movement are not the primary sensory focus." }
  },
  {
    id: "QBING_H39",
    topic: "GRAMMAR AND ADVERBS",
    passage: "Silently and cautiously, the investigator crept across the creaking wooden floorboards to inspect the open window.",
    q: "What grammatical role do the words 'Silently' and 'cautiously' play in the sentence?",
    opts: [
      "They function as adverbs of manner, describing how the action was performed",
      "They function as adjectives modifying the noun 'investigator'",
      "They function as conjunctions linking two independent clauses",
      "They function as temporal markers indicating when the event took place"
    ],
    ans: 0,
    whyRight: "Adverbs of manner explain how an action is carried out.",
    wrongDiag: { 1: "Adjectives modify nouns; these modify the verb 'crept'.", 2: "They do not link clauses.", 3: "They describe manner, not time." }
  },
  {
    id: "QBING_H40",
    topic: "CONDITIONAL SENTENCES",
    passage: "Had the research team calibrated the spectrometer prior to the experiment, they would have detected the anomalous isotope signature.",
    q: "What type of conditional structure is used here, and what is its implied factual meaning?",
    opts: [
      "Inverted Conditional Type 3, implying they did not calibrate it and missed the signature",
      "Conditional Type 1, implying a high probability of future scientific discovery",
      "Conditional Type 2, indicating an ongoing present inability to measure isotopes",
      "Zero Conditional, stating an invariable law of chemical reactions"
    ],
    ans: 0,
    whyRight: "Inverted Type 3 conditional expresses a past unreal condition and its past unreal result.",
    wrongDiag: { 1: "Type 1 deals with real future possibilities.", 2: "Type 2 refers to present hypothetical states.", 3: "Zero conditional states universal facts." }
  },
  {
    id: "QBING_H41",
    topic: "REPORT TEXT",
    passage: "Photosynthesis is the biochemical pathway by which phototrophs convert light energy into chemical energy. Oxygen is liberated as a primary byproduct.",
    q: "Which linguistic feature is most characteristic of scientific report texts in this passage?",
    opts: [
      "The extensive use of technical nomenclature and timeless present tense verbs",
      "The heavy reliance on subjective emotional anecdotes and suspenseful plotting",
      "The presence of direct character dialogue and first-person pronouns",
      "The use of past continuous tense to describe historical legends"
    ],
    ans: 0,
    whyRight: "Scientific reports utilize technical vocabulary and timeless present tense to state universal facts.",
    wrongDiag: { 1: "Emotional anecdotes belong to recounts.", 2: "First-person pronouns belong to narratives.", 3: "Past continuous describes ongoing past actions." }
  },
  {
    id: "QBING_H42",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of artificial intelligence in education argue that personalized algorithms maximize student engagement. Conversely, detractors contend that excessive screen time degrades human mentorship.",
    q: "What transitional function do words like 'Conversely' serve in a discussion text?",
    opts: [
      "To signal a strong contrast or opposition between arguments",
      "To summarize numerical data chronologically",
      "To introduce a direct supporting example",
      "To indicate a concluding personal opinion"
    ],
    ans: 0,
    whyRight: "Words like 'Conversely' signal contrast between differing viewpoints in a discussion.",
    wrongDiag: { 1: "Chronological summary requires temporal markers.", 2: "Supporting examples use 'for instance'.", 3: "Conclusions use 'in conclusion'." }
  },
  {
    id: "QBING_H43",
    topic: "HORTATORY EXPOSITION",
    passage: "It is imperative that municipal governments restrict heavy commercial trucks from residential zones during peak commuting hours. Lives are needlessly endangered daily.",
    q: "Which modal construction establishes the strong recommendation characteristic of hortatory exposition?",
    opts: [
      "The mandatory modal construction 'It is imperative that ... restrict'",
      "The past conditional structure 'might have restricted'",
      "The interrogative inquiry 'Should trucks be allowed?'",
      "The passive descriptive observation 'Trucks were parked'"
    ],
    ans: 0,
    whyRight: "'It is imperative that' acts as a strong deontic modal expression demanding action.",
    wrongDiag: { 1: "Past conditional expresses counterfactuals.", 2: "Interrogatives ask questions.", 3: "Passive observations state facts." }
  },
  {
    id: "QBING_H44",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The proliferation of unverified digital information undermines democratic deliberation. When algorithms prioritize sensationalism over verified reporting, public discourse devolves into polarization.",
    q: "How does the second sentence function relative to the first in this analytical exposition?",
    opts: [
      "It provides the logical causal mechanism explaining how the thesis assertion occurs",
      "It contradicts the premise established in the opening thesis statement",
      "It offers an unrelated humorous anecdote about social media influencers",
      "It lists chronological dates for the invention of printing presses"
    ],
    ans: 0,
    whyRight: "The second sentence explains the 'why' and 'how' supporting the opening thesis.",
    wrongDiag: { 1: "It supports rather than contradicts.", 2: "It is a serious sociological argument.", 3: "Printing press history is irrelevant." }
  },
  {
    id: "QBING_H45",
    topic: "REVIEW TEXT",
    passage: "While the cinematography achieves breathtaking visual grandeur, the convoluted script ultimately collapses under the weight of unresolved subplots.",
    q: "What balanced evaluative technique is demonstrated by the reviewer in this excerpt?",
    opts: [
      "Acknowledging positive artistic merits before highlighting critical flaws",
      "Dismissing the entire film without providing any specific criteria",
      "Focusing exclusively on the actor's personal biography outside of the film",
      "Translating the script word-for-word into an alternate language"
    ],
    ans: 0,
    whyRight: "Balanced reviews evaluate both strengths and weaknesses objectively.",
    wrongDiag: { 1: "Dismissing without criteria is subjective bias.", 2: "Personal biographies are separate.", 3: "Translation is not evaluative review." }
  },
  {
    id: "QBING_H46",
    topic: "JOB APPLICATION LETTER",
    passage: "Having successfully managed multi-channel digital campaigns for three consecutive years at Apex Media, I am confident in my ability to elevate your brand's market presence.",
    q: "What is the strategic purpose of this opening sentence in a professional cover letter?",
    opts: [
      "To highlight relevant professional qualifications and establish immediate value",
      "To inquire about vacation policies and salary negotiations before applying",
      "To complain about previous management practices at a former workplace",
      "To ask the hiring manager for personal book recommendations"
    ],
    ans: 0,
    whyRight: "Highlighting past accomplishments proves competency and adds immediate value.",
    wrongDiag: { 1: "Vacation policies are discussed after offers.", 2: "Complaining is unprofessional.", 3: "Book recommendations are irrelevant." }
  },
  {
    id: "QBING_H47",
    topic: "NEWS ITEM TEXT",
    passage: "According to precinct commander Chief Inspector Harsono, the suspect surrendered voluntarily after negotiators established contact via telephone early Wednesday.",
    q: "In the structure of a news item text, what specific role do attributed statements from officials play?",
    opts: [
      "The
y serve as reliable sources supporting the background and credibility of the report",
      "They function as fictional dialogue advancing a mystery novel plot",
      "They provide subjective poetic imagery for an analytical essay",
      "They act as imperative commands directing the reader's personal behavior"
    ],
    ans: 0,
    whyRight: "Attributed quotes from authoritative figures provide factual backing and sources.",
    wrongDiag: { 1: "Fictional dialogue belongs to literature.", 2: "Poetic imagery belongs to poetry.", 3: "Imperative commands belong to instructions." }
  },
  {
    id: "QBING_H48",
    topic: "CAPTION TEXT",
    passage: "Volunteers from the Green Earth Initiative planting mangrove saplings along the erosion-prone coastline of Muara Gembong. [A. Rachman / Antara Photos]",
    q: "How does this caption complement the accompanying photograph effectively?",
    opts: [
      "It identifies the actors, activity, location, and photo credit without redundant guessing",
      "It provides a fictional commentary about sea monsters",
      "It lists unrelated meteorological data for the Sahara desert",
      "It offers instructions on how to bake a chocolate cake"
    ],
    ans: 0,
    whyRight: "Effective captions provide who, what, where, and attribution cleanly.",
    wrongDiag: { 1: "Sea monsters are irrelevant.", 2: "Sahara data has no connection.", 3: "Baking instructions are out of context." }
  },
  {
    id: "QBING_H49",
    topic: "OFFERING HELP SERVICES",
    passage: "You look overwhelmed with those heavy archive boxes. Shall I carry them up to the third-floor office for you?",
    q: "Which expression is most appropriate for accepting the offer politely?",
    opts: [
      "Thank you so much, that would be an enormous help to me.",
      "No, do it yourself because I am too tired to care.",
      "Why would you ever suggest such an unnecessary task?",
      "I refuse to accept any assistance from anyone."
    ],
    ans: 0,
    whyRight: "Polite acceptance expresses gratitude and acknowledges the helpful gesture.",
    wrongDiag: { 1: "Telling someone to do it themselves is rude.", 2: "Questioning necessity rudely rejects help.", 3: "Refusing aggressively violates etiquette." }
  },
  {
    id: "QBING_H50",
    topic: "VOCABULARY SYNONYM ANTONYM",
    passage: "The delegates reached a tentative agreement pending final budgetary approval from the board of directors.",
    q: "Which word is an exact antonym for the word 'tentative' as used in this context?",
    opts: [
      "Definitive or conclusive",
      "Uncertain or hesitant",
      "Temporary or provisional",
      "Ambiguous or vague"
    ],
    ans: 0,
    whyRight: "'Tentative' means provisional or not fully finalized; its antonym is definitive or conclusive.",
    wrongDiag: { 1: "Uncertain is a synonym.", 2: "Temporary is a synonym.", 3: "Ambiguous shares similar meaning." }
  },
  {
    id: "QBING_H51",
    topic: "PERSONIFICATION",
    passage: "The ancient oak tree stretched its gnarled fingers across the misty path, whispering secrets to the midnight wind.",
    q: "Which figurative device is prominently demonstrated in the sentence?",
    opts: [
      "Personification, attributing human characteristics to non-human elements",
      "Hyperbole, using extreme exaggeration to emphasize size",
      "Simile, making a direct comparison using 'like' or 'as'",
      "Irony, stating the exact opposite of what is intended"
    ],
    ans: 0,
    whyRight: "Personification gives human traits to inanimate objects or nature.",
    wrongDiag: { 1: "Hyperbole involves exaggeration.", 2: "Simile requires 'like' or 'as'.", 3: "Irony involves contradiction." }
  },
  {
    id: "QBING_H52",
    topic: "IDENTIFYING FEELINGS",
    passage: "Clutching the tattered letter to her chest, Clara stared at the empty platform, a suffocating lump rising in her throat as the train whistle faded.",
    q: "What emotional state or mood is best conveyed through Clara's actions?",
    opts: [
      "Deep sorrow, loneliness, and despair",
      "Extreme excitement and joyous anticipation",
      "Aggression and fierce competitive anger",
      "Complete indifference and apathy"
    ],
    ans: 0,
    whyRight: "Clutching a tattered letter with a lump in her throat signifies sorrow and heartbreak.",
    wrongDiag: { 1: "Excitement involves smiling or eager movement.", 2: "Anger requires confrontational behavior.", 3: "Indifference implies lack of emotion." }
  },
  {
    id: "QBING_H53",
    topic: "NARRATIVE TEXT",
    passage: "Long ago, in a secluded village nestled deep within the emerald mountains, lived a humble weaver named Kaelen. Every day, he spun silk threads infused with glowing pigments of twilight.",
    q: "What is the primary function of the opening paragraph in a narrative text?",
    opts: [
      "To introduce the characters, setting, and time of the story (Orientation)",
      "To present a major moral dilemma and resolve the central conflict",
      "To provide statistical data regarding weaving production in ancient times",
      "To argue against the industrialization of traditional handicrafts"
    ],
    ans: 0,
    whyRight: "The opening paragraph serves as the orientation, introducing characters, time, and setting.",
    wrongDiag: { 1: "Resolving conflict occurs in the resolution, not the opening.", 2: "Statistical data belongs to reports.", 3: "Argumentation belongs to exposition." }
  },
  {
    id: "QBING_H54",
    topic: "SENSORY DETAIL",
    passage: "The damp morning air carried the sharp fragrance of crushed pine needles, mingling with the low, distant rumble of a cascading waterfall.",
    q: "Which sensory detail is most prominently emphasized in the passage?",
    opts: [
      "Olfactory and auditory details (smell and sound)",
      "Gustatory and tactile details (taste and touch)",
      "Visual and statistical details (sight and data)",
      "Kinesthetic and chronological details (movement and time)"
    ],
    ans: 0,
    whyRight: "Fragrance relates to smell (olfactory) and rumble relates to sound (auditory).",
    wrongDiag: { 1: "No taste or physical touch is described.", 2: "No statistics are presented.", 3: "Time and movement are not the primary sensory focus." }
  },
  {
    id: "QBING_H55",
    topic: "GRAMMAR AND ADVERBS",
    passage: "Silently and cautiously, the investigator crept across the creaking wooden floorboards to inspect the open window.",
    q: "What grammatical role do the words 'Silently' and 'cautiously' play in the sentence?",
    opts: [
      "They function as adverbs of manner, describing how the action was performed",
      "They function as adjectives modifying the noun 'investigator'",
      "They function as conjunctions linking two independent clauses",
      "They function as temporal markers indicating when the event took place"
    ],
    ans: 0,
    whyRight: "Adverbs of manner explain how an action is carried out.",
    wrongDiag: { 1: "Adjectives modify nouns; these modify the verb 'crept'.", 2: "They do not link clauses.", 3: "They describe manner, not time." }
  },
  {
    id: "QBING_H56",
    topic: "CONDITIONAL SENTENCES",
    passage: "Had the research team calibrated the spectrometer prior to the experiment, they would have detected the anomalous isotope signature.",
    q: "What type of conditional structure is used here, and what is its implied factual meaning?",
    opts: [
      "Inverted Conditional Type 3, implying they did not calibrate it and missed the signature",
      "Conditional Type 1, implying a high probability of future scientific discovery",
      "Conditional Type 2, indicating an ongoing present inability to measure isotopes",
      "Zero Conditional, stating an invariable law of chemical reactions"
    ],
    ans: 0,
    whyRight: "Inverted Type 3 conditional expresses a past unreal condition and its past unreal result.",
    wrongDiag: { 1: "Type 1 deals with real future possibilities.", 2: "Type 2 refers to present hypothetical states.", 3: "Zero conditional states universal facts." }
  },
  {
    id: "QBING_H57",
    topic: "REPORT TEXT",
    passage: "Photosynthesis is the biochemical pathway by which phototrophs convert light energy into chemical energy. Oxygen is liberated as a primary byproduct.",
    q: "Which linguistic feature is most characteristic of scientific report texts in this passage?",
    opts: [
      "The extensive use of technical nomenclature and timeless present tense verbs",
      "The heavy reliance on subjective emotional anecdotes and suspenseful plotting",
      "The presence of direct character dialogue and first-person pronouns",
      "The use of past continuous tense to describe historical legends"
    ],
    ans: 0,
    whyRight: "Scientific reports utilize technical vocabulary and timeless present tense to state universal facts.",
    wrongDiag: { 1: "Emotional anecdotes belong to recounts.", 2: "First-person pronouns belong to narratives.", 3: "Past continuous describes ongoing past actions." }
  },
  {
    id: "QBING_H58",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of artificial intelligence in education argue that personalized algorithms maximize student engagement. Conversely, detractors contend that excessive screen time degrades human mentorship.",
    q: "What transitional function do words like 'Conversely' serve in a discussion text?",
    opts: [
      "To signal a strong contrast or opposition between arguments",
      "To summarize numerical data chronologically",
      "To introduce a direct supporting example",
      "To indicate a concluding personal opinion"
    ],
    ans: 0,
    whyRight: "Words like 'Conversely' signal contrast between differing viewpoints in a discussion.",
    wrongDiag: { 1: "Chronological summary requires temporal markers.", 2: "Supporting examples use 'for instance'.", 3: "Conclusions use 'in conclusion'." }
  },
  {
    id: "QBING_H59",
    topic: "HORTATORY EXPOSITION",
    passage: "It is imperative that municipal governments restrict heavy commercial trucks from residential zones during peak commuting hours. Lives are needlessly endangered daily.",
    q: "Which modal construction establishes the strong recommendation characteristic of hortatory exposition?",
    opts: [
      "The mandatory modal construction 'It is imperative that ... restrict'",
      "The past conditional structure 'might have restricted'",
      "The interrogative inquiry 'Should trucks be allowed?'",
      "The passive descriptive observation 'Trucks were parked'"
    ],
    ans: 0,
    whyRight: "'It is imperative that' acts as a strong deontic modal expression demanding action.",
    wrongDiag: { 1: "Past conditional expresses counterfactuals.", 2: "Interrogatives ask questions.", 3: "Passive observations state facts." }
  },
  {
    id: "QBING_H60",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The proliferation of unverified digital information undermines democratic deliberation. When algorithms prioritize sensationalism over verified reporting, public discourse devolves into polarization.",
    q: "How does the second sentence function relative to the first in this analytical exposition?",
    opts: [
      "It provides the logical causal mechanism explaining how the thesis assertion occurs",
      "It contradicts the premise established in the opening thesis statement",
      "It offers an unrelated humorous anecdote about social media influencers",
      "It lists chronological dates for the invention of printing presses"
    ],
    ans: 0,
    whyRight: "The second sentence explains the 'why' and 'how' supporting the opening thesis.",
    wrongDiag: { 1: "It supports rather than contradicts.", 2: "It is a serious sociological argument.", 3: "Printing press history is irrelevant." }
  }
];
