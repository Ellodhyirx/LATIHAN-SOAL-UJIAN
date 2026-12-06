export const FULL_BANK_BING = [
  {
    id: "QBING_E01",
    topic: "ANNOUNCEMENT TEXT",
    passage: "SCHOOL LIBRARY MAINTENANCE NOTICE\n\nAttention all students and faculty members,\n\nPlease be informed that the main school library—including the quiet reading lounge, multimedia computer stations, and reference archive—will be closed this Friday afternoon, November 14, starting at 12:30 PM. This temporary closure is necessary to allow certified technicians to conduct routine pest control maintenance and deep sanitization across all bookshelves and storage rooms.\n\nStudents who need to return borrowed books on Friday afternoon may drop them into the automated return slot located beside the main entrance. Regular library operations and borrowing services will resume as usual on Monday morning at 7:30 AM. We apologize for any inconvenience caused and thank you for your cooperation.",
    q: "What is the primary purpose of this announcement?",
    opts: [
      "To inform students about the temporary library closure and its reason",
      "To invite students to join the school pest control team",
      "To advertise new books arriving at the library on Friday",
      "To announce a change in school starting hours"
    ],
    ans: 0,
    whyRight: "The announcement directly informs students about the closure and reason.",
    wrongDiag: { 1: "It is not an invitation to join.", 2: "It announces a closure, not new books.", 3: "School starting hours are not mentioned." }
  },
  {
    id: "QBING_E02",
    topic: "ANNOUNCEMENT TEXT",
    passage: "SCHOOL LIBRARY MAINTENANCE NOTICE\n\nAttention all students and faculty members,\n\nPlease be informed that the main school library—including the quiet reading lounge, multimedia computer stations, and reference archive—will be closed this Friday afternoon, November 14, starting at 12:30 PM. This temporary closure is necessary to allow certified technicians to conduct routine pest control maintenance and deep sanitization across all bookshelves and storage rooms.\n\nStudents who need to return borrowed books on Friday afternoon may drop them into the automated return slot located beside the main entrance. Regular library operations and borrowing services will resume as usual on Monday morning at 7:30 AM. We apologize for any inconvenience caused and thank you for your cooperation.",
    q: "When will the library be closed?",
    opts: [
      "This Friday afternoon",
      "Next Monday morning",
      "Every weekend",
      "Throughout the entire month"
    ],
    ans: 0,
    whyRight: "The text states the library will close this Friday afternoon.",
    wrongDiag: { 1: "Monday is not mentioned.", 2: "Weekends are not mentioned.", 3: "The entire month is incorrect." }
  },
  {
    id: "QBING_E03",
    topic: "PROCEDURAL TEXT",
    passage: "HOW TO OPERATE YOUR INSTANT FILM CAMERA\n\nCapturing physical memories with an instant camera is simple, provided you follow the proper preparation steps to avoid exposing the unprinted film to light.\n\nMaterials Needed:\n- 1 Instant Film Camera\n- 2 fresh AA alkaline batteries\n- 1 sealed instant film cartridge\n\nStep-by-Step Instructions:\n1. Slide the battery compartment latch on the right side of the camera body and insert two AA batteries, ensuring the positive (+) and negative (-) terminals align with the engraved diagram.\n2. Open the film door at the back of the camera, take the film cartridge out of its protective foil wrapper, and load the film cartridge matching the yellow marks inside the slot without pressing on the black protective cover.\n3. Close the back cover securely until you hear a firm click, then press the power button next to the lens to eject the black protective slide automatically before taking your first photograph.",
    q: "What should be done immediately after inserting the batteries?",
    opts: [
      "Load the film cartridge matching the yellow marks",
      "Turn on the flash and take a test photo",
      "Clean the glass lens with a wet cloth",
      "Store the camera back in its original box"
    ],
    ans: 0,
    whyRight: "The instructions state: first insert batteries, next load film matching yellow marks.",
    wrongDiag: { 1: "Taking a test photo is not mentioned as the immediate step.", 2: "Cleaning lenses is not instructed here.", 3: "Storing the camera contradicts operation." }
  },
  {
    id: "QBING_E04",
    topic: "PROCEDURAL TEXT",
    passage: "HOW TO OPERATE YOUR INSTANT FILM CAMERA\n\nCapturing physical memories with an instant camera is simple, provided you follow the proper preparation steps to avoid exposing the unprinted film to light.\n\nMaterials Needed:\n- 1 Instant Film Camera\n- 2 fresh AA alkaline batteries\n- 1 sealed instant film cartridge\n\nStep-by-Step Instructions:\n1. Slide the battery compartment latch on the right side of the camera body and insert two AA batteries, ensuring the positive (+) and negative (-) terminals align with the engraved diagram.\n2. Open the film door at the back of the camera, take the film cartridge out of its protective foil wrapper, and load the film cartridge matching the yellow marks inside the slot without pressing on the black protective cover.\n3. Close the back cover securely until you hear a firm click, then press the power button next to the lens to eject the black protective slide automatically before taking your first photograph.",
    q: "How many batteries are required to operate the camera?",
    opts: [
      "Two AA batteries",
      "Four AAA batteries",
      "A rechargeable lithium pack",
      "One button cell battery"
    ],
    ans: 0,
    whyRight: "The text explicitly specifies two AA batteries.",
    wrongDiag: { 1: "Four AAA is incorrect.", 2: "Lithium pack is not mentioned.", 3: "Button cell is incorrect." }
  },
  {
    id: "QBING_E05",
    topic: "RECOUNT TEXT",
    passage: "Last weekend, my family and I visited Mount Merbabu in Central Java for a two-day camping trip. We had spent the previous week packing warm jackets, thermal sleeping bags, and portable cooking gear because temperatures on the upper slopes often drop near freezing at night.\n\nWe started our trek from the Selo basecamp early Saturday morning while the mountain trail was still shrouded in cool mist. Along the steep dirt path, we passed lush pine forests and open grassy meadows dotted with wild edelweiss flowers. After four hours of steady climbing and brief water breaks, we finally reached the Sabana Satu campsite by noon and pitched our tents before the afternoon fog rolled in.\n\nThat evening, we cooked warm vegetable soup over a camp stove and watched a breathtaking blanket of stars emerge above the neighboring peak of Mount Merapi. On Sunday morning, we packed all our trash carefully and descended back to the village, exhausted yet deeply refreshed by the mountain air.",
    q: "What is the primary function of a recount text like this?",
    opts: [
      "To retell past events or experiences in chronological order",
      "To argue for the preservation of mountain forests",
      "To give instructions on how to climb mountains safely",
      "To describe the physical traits of Mount Merbabu"
    ],
    ans: 0,
    whyRight: "Recount texts retell past experiences chronologically.",
    wrongDiag: { 1: "Arguing preservation belongs to exposition.", 2: "Instructions belong to procedures.", 3: "Physical description belongs to descriptive text." }
  },
  {
    id: "QBING_E06",
    topic: "RECOUNT TEXT",
    passage: "Last weekend, my family and I visited Mount Merbabu in Central Java for a two-day camping trip. We had spent the previous week packing warm jackets, thermal sleeping bags, and portable cooking gear because temperatures on the upper slopes often drop near freezing at night.\n\nWe started our trek from the Selo basecamp early Saturday morning while the mountain trail was still shrouded in cool mist. Along the steep dirt path, we passed lush pine forests and open grassy meadows dotted with wild edelweiss flowers. After four hours of steady climbing and brief water breaks, we finally reached the Sabana Satu campsite by noon and pitched our tents before the afternoon fog rolled in.\n\nThat evening, we cooked warm vegetable soup over a camp stove and watched a breathtaking blanket of stars emerge above the neighboring peak of Mount Merapi. On Sunday morning, we packed all our trash carefully and descended back to the village, exhausted yet deeply refreshed by the mountain air.",
    q: "When did the family reach the campsite?",
    opts: [
      "By noon on Saturday",
      "Late Sunday evening",
      "Early Friday morning",
      "Midnight on Saturday"
    ],
    ans: 0,
    whyRight: "The text states they reached the campsite by noon.",
    wrongDiag: { 1: "Sunday evening is incorrect.", 2: "Friday is incorrect.", 3: "Midnight is incorrect." }
  },
  {
    id: "QBING_E07",
    topic: "DESCRIPTIVE TEXT",
    passage: "Orangutans are great apes native to the tropical rainforests of Borneo and Sumatra, easily recognized by their distinctive reddish-brown hair and expressive, intelligent faces. Unlike other great apes that spend much of their time on the ground, orangutans lead an almost exclusively arboreal lifestyle, moving gracefully from branch to branch high in the forest canopy.\n\nAn adult male orangutan possesses remarkably long, powerful arms that can span up to two meters from fingertip to fingertip, far exceeding his standing height. Mature males also develop prominent fleshy cheek pads called flanges and a large throat pouch used to produce deep, booming 'long calls' that echo across several kilometers of dense jungle.\n\nTheir diet consists primarily of wild fruits such as figs and durians, supplemented by young leaves, tree bark, and insects. At dusk, each orangutan constructs a fresh sleeping nest high in the trees by bending and weaving leafy branches together into a sturdy platform.",
    q: "Which tense is predominantly used in descriptive texts to state facts about animals?",
    opts: [
      "Simple Present Tense",
      "Past Continuous Tense",
      "Future Perfect Tense",
      "Past Perfect Tense"
    ],
    ans: 0,
    whyRight: "Simple present tense is used for permanent facts and characteristics.",
    wrongDiag: { 1: "Past continuous is for past ongoing actions.", 2: "Future perfect is for future timelines.", 3: "Past perfect is for prior past actions." }
  },
  {
    id: "QBING_E08",
    topic: "DESCRIPTIVE TEXT",
    passage: "Orangutans are great apes native to the tropical rainforests of Borneo and Sumatra, easily recognized by their distinctive reddish-brown hair and expressive, intelligent faces. Unlike other great apes that spend much of their time on the ground, orangutans lead an almost exclusively arboreal lifestyle, moving gracefully from branch to branch high in the forest canopy.\n\nAn adult male orangutan possesses remarkably long, powerful arms that can span up to two meters from fingertip to fingertip, far exceeding his standing height. Mature males also develop prominent fleshy cheek pads called flanges and a large throat pouch used to produce deep, booming 'long calls' that echo across several kilometers of dense jungle.\n\nTheir diet consists primarily of wild fruits such as figs and durians, supplemented by young leaves, tree bark, and insects. At dusk, each orangutan constructs a fresh sleeping nest high in the trees by bending and weaving leafy branches together into a sturdy platform.",
    q: "What color hair do orangutans have according to the passage?",
    opts: [
      "Reddish-brown",
      "Jet black",
      "Snow white",
      "Golden yellow"
    ],
    ans: 0,
    whyRight: "The passage explicitly mentions reddish-brown hair.",
    wrongDiag: { 1: "Black is incorrect.", 2: "White is incorrect.", 3: "Yellow is incorrect." }
  },
  {
    id: "QBING_E09",
    topic: "REPORT TEXT",
    passage: "Earthquakes are sudden tremors of the ground caused by the abrupt release of accumulated stress along tectonic plate boundaries, sending powerful seismic waves radiating through the Earth's crust. Earth's outer shell is divided into massive interlocking lithospheric plates that continuously grind, collide, or slide past one another at imperceptible speeds.\n\nWhen friction locks the jagged edges of two tectonic plates together, elastic strain builds up within the surrounding rock strata over decades or centuries. Once the accumulated pressure exceeds the structural strength of the rocks, the fault line ruptures suddenly at an underground point known as the hypocenter, while the point directly above it on the surface is called the epicenter.\n\nSeismologists measure the energy released by earthquakes using sensitive instruments called seismographs and classify their magnitude on logarithmic scales. Depending on their depth and intensity, major earthquakes can trigger secondary hazards such as landslides, soil liquefaction, and devastating ocean tsunamis.",
    q: "What is the main purpose of an informational report text?",
    opts: [
      "To present factual information about a general class of things objectively",
      "To entertain readers with fictional adventure stories",
      "To persuade citizens to donate to earthquake victims",
      "To recount personal memories of past natural disasters"
    ],
    ans: 0,
    whyRight: "Reports present objective, factual information about phenomena or classes of things.",
    wrongDiag: { 1: "Fictional adventure belongs to narrative.", 2: "Persuasion belongs to hortatory text.", 3: "Personal memories belong to recount." }
  },
  {
    id: "QBING_E10",
    topic: "REPORT TEXT",
    passage: "Earthquakes are sudden tremors of the ground caused by the abrupt release of accumulated stress along tectonic plate boundaries, sending powerful seismic waves radiating through the Earth's crust. Earth's outer shell is divided into massive interlocking lithospheric plates that continuously grind, collide, or slide past one another at imperceptible speeds.\n\nWhen friction locks the jagged edges of two tectonic plates together, elastic strain builds up within the surrounding rock strata over decades or centuries. Once the accumulated pressure exceeds the structural strength of the rocks, the fault line ruptures suddenly at an underground point known as the hypocenter, while the point directly above it on the surface is called the epicenter.\n\nSeismologists measure the energy released by earthquakes using sensitive instruments called seismographs and classify their magnitude on logarithmic scales. Depending on their depth and intensity, major earthquakes can trigger secondary hazards such as landslides, soil liquefaction, and devastating ocean tsunamis.",
    q: "What causes earthquakes according to the passage?",
    opts: [
      "The release of stress along tectonic plate boundaries",
      "Strong winds blowing across desert sand dunes",
      "Heavy rainfall saturating mountain soil",
      "Melting polar ice caps rising sea levels"
    ],
    ans: 0,
    whyRight: "The text states earthquakes are caused by the release of stress along tectonic plate boundaries.",
    wrongDiag: { 1: "Winds do not cause earthquakes.", 2: "Rainfall does not cause tectonic tremors.", 3: "Melting ice is unrelated." }
  },
  {
    id: "QBING_E11",
    topic: "NEWS ITEM TEXT",
    passage: "JAKARTA — A four-hour standoff at a commercial warehouse in North Jakarta ended peacefully early Wednesday morning without any injuries reported among civilians or law enforcement officers.\n\nPolice units initially cordoned off the industrial block at 11:30 PM on Tuesday night after receiving an emergency call regarding an armed robbery suspect barricaded inside the storage facility. Crisis response teams evacuated nearby workers and established a secure perimeter while specialized negotiators initiated communication.\n\nAccording to precinct commander Chief Inspector Harsono, the suspect surrendered voluntarily after negotiators established contact via telephone early Wednesday. \"Our primary objective was to resolve the incident without endangering lives, and sustained dialogue convinced him to lay down his weapon,\" Harsono told reporters at the scene.",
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
    passage: "Volunteers from the Green Earth Initiative planting mangrove saplings along the erosion-prone coastline of Muara Gembong, Bekasi, on Saturday, November 8, 2026. Over 3,500 Rhizophora seedlings were planted during the weekend conservation drive to restore degraded coastal wetlands and protect local fishing villages from tidal flooding. [A. Rachman / Antara Photos]",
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
    passage: "Daniel: Good afternoon, Ms. Ratna. Are you moving all of these files to the new administrative wing today?\nMs. Ratna: Yes, Daniel. We are reorganizing the student records before the accreditation audit next week, and there are still six more cartons left in the hallway.\nDaniel: You look overwhelmed with those heavy archive boxes. Shall I carry them up to the third-floor office for you?\nMs. Ratna: Oh, I wouldn't want to pull you away from your own work if you're busy.\nDaniel: Not at all! I just finished submitting my weekly report, so I have twenty minutes to spare.",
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
    passage: "Following six hours of intense negotiations in Geneva, representatives from twelve participating nations drafted a preliminary framework for cross-border clean energy grid sharing. While several technical clauses regarding transmission tariffs remain open to revision next month, the delegates reached a tentative agreement pending final budgetary approval from the board of directors. Officials emphasized that the document will only become legally binding once every national ministry ratifies the financial annex.",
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
    passage: "Midnight had long passed when Arthur finally stepped beyond the stone gates of the quiet village. A pale silver mist curled lazily around his boots, obscuring the familiar cobblestones ahead. Along the edge of the forest trail, the ancient oak tree stretched its gnarled fingers across the misty path, whispering secrets to the midnight wind. Arthur pulled his wool coat tighter around his shoulders and quickened his pace toward the distant lantern light.",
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
    passage: "The evening express pulled away from the station in a cloud of white steam, its red taillights shrinking rapidly into the autumn dusk. Clutching the tattered letter to her chest, Clara stared at the empty platform, a suffocating lump rising in her throat as the train whistle faded. She remained motionless beside the iron bench long after the last passengers had hurried toward the exit gates, unable to bring herself to walk back to an empty house.",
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
    topic: "ANALYTICAL EXPOSITION",
    passage: "In an era dominated by sedentary desk jobs and prolonged screen exposure, maintaining a consistent workout routine is vital not only for physical health but also for mental sharpness. Many people mistakenly view exercise solely as a method for weight control, overlooking its profound neurological benefits.\n\nFirst, regular physical exercise dramatically improves cognitive function by increasing blood flow and neurogenesis in the hippocampus, the brain region responsible for memory consolidation and spatial learning. Furthermore, aerobic activity stimulates the release of brain-derived neurotrophic factor (BDNF), a protein that strengthens synaptic connections and protects neurons against age-related decline.\n\nSecond, structured movement reduces chronic cortisol levels and enhances executive focus throughout the workday. Therefore, integrating regular physical activity into daily schedules is an essential investment in long-term cognitive performance.",
    q: "What is the core purpose of an analytical exposition text like the passage above?",
    opts: [
      "To persuade the reader that a certain matter is the case by presenting supporting arguments",
      "To recount historical events in chronological sequence for entertainment",
      "To provide step-by-step instructions on how to perform a laboratory experiment",
      "To describe the physical characteristics of a specific individual animal"
    ],
    ans: 0,
    whyRight: "Analytical exposition aims to persuade readers via logical arguments supporting a thesis.",
    wrongDiag: { 1: "Chronological recounting belongs to recounts.", 2: "Step-by-step instructions belong to procedures.", 3: "Physical descriptions belong to descriptive texts." }
  },
  {
    id: "QBING_E18",
    topic: "ANALYTICAL EXPOSITION",
    passage: "In an era dominated by sedentary desk jobs and prolonged screen exposure, maintaining a consistent workout routine is vital not only for physical health but also for mental sharpness. Many people mistakenly view exercise solely as a method for weight control, overlooking its profound neurological benefits.\n\nFirst, regular physical exercise dramatically improves cognitive function by increasing blood flow and neurogenesis in the hippocampus, the brain region responsible for memory consolidation and spatial learning. Furthermore, aerobic activity stimulates the release of brain-derived neurotrophic factor (BDNF), a protein that strengthens synaptic connections and protects neurons against age-related decline.\n\nSecond, structured movement reduces chronic cortisol levels and enhances executive focus throughout the workday. Therefore, integrating regular physical activity into daily schedules is an essential investment in long-term cognitive performance.",
    q: "According to the passage, which part of the brain experiences neurogenesis due to exercise?",
    opts: [
      "The hippocampus",
      "The prefrontal cortex",
      "The cerebellum",
      "The amygdala"
    ],
    ans: 0,
    whyRight: "The text explicitly states that exercise increases neurogenesis in the hippocampus.",
    wrongDiag: { 1: "Prefrontal cortex is not mentioned.", 2: "Cerebellum is not mentioned.", 3: "Amygdala is not mentioned." }
  },
  {
    id: "QBING_E19",
    topic: "PROCEDURAL TEXT",
    passage: "HOW TO APPLY OPTICAL ADHESIVE TO TEMPERED GLASS\n\nProper surface preparation is essential when bonding optical glass components so that microscopic air bubbles or dust particles do not distort light transmission.\n\nRequired Equipment:\n- Lint-free microfiber cloth\n- Isopropyl alcohol (99% pure)\n- Optical-grade chemical bonding agent\n- UV curing lamp\n\nProcedure:\n1. First, ensure the glass surface is entirely free of dust using a microfiber cloth lightly dampened with isopropyl alcohol, wiping in a single direction.\n2. Next, apply a thin, even layer of chemical bonding agent along the center of the glass plate without letting the applicator tip touch the surface.\n3. Finally, align the secondary glass panel slowly from one edge to the other to push out trapped air, and cure the assembly under a UV lamp for sixty seconds.",
    q: "What type of text structure do instructional steps like these typically represent?",
    opts: [
      "Procedure text utilizing imperative verbs and chronological sequence markers",
      "Narrative text featuring imaginative character development and dialogue",
      "Report text presenting generalized classifications of scientific data",
      "Recount text documenting personal past holiday experiences"
    ],
    ans: 0,
    whyRight: "Procedural texts use sequence words ('First', 'Next') and imperative verbs to instruct.",
    wrongDiag: { 1: "Imaginative plots belong to narratives.", 2: "Scientific classifications belong to reports.", 3: "Personal history belongs to recounts." }
  },
  {
    id: "QBING_E20",
    topic: "PROCEDURAL TEXT",
    passage: "HOW TO APPLY OPTICAL ADHESIVE TO TEMPERED GLASS\n\nProper surface preparation is essential when bonding optical glass components so that microscopic air bubbles or dust particles do not distort light transmission.\n\nRequired Equipment:\n- Lint-free microfiber cloth\n- Isopropyl alcohol (99% pure)\n- Optical-grade chemical bonding agent\n- UV curing lamp\n\nProcedure:\n1. First, ensure the glass surface is entirely free of dust using a microfiber cloth lightly dampened with isopropyl alcohol, wiping in a single direction.\n2. Next, apply a thin, even layer of chemical bonding agent along the center of the glass plate without letting the applicator tip touch the surface.\n3. Finally, align the secondary glass panel slowly from one edge to the other to push out trapped air, and cure the assembly under a UV lamp for sixty seconds.",
    q: "What tool should be used first according to the instructions?",
    opts: [
      "A microfiber cloth",
      "A heavy wire brush",
      "A sponge soaked in soapy water",
      "A high-speed electric sander"
    ],
    ans: 0,
    whyRight: "The text explicitly specifies cleaning the surface using a microfiber cloth.",
    wrongDiag: { 1: "Wire brush is not mentioned.", 2: "Soapy water is not mentioned.", 3: "Electric sander is not mentioned." }
  },
  {
    id: "QBING_E21",
    topic: "RECOUNT TEXT",
    passage: "Last summer, our university speleology expedition team spent three weeks mapping the subterranean caverns of Gunung Kidul in Yogyakarta. Equipped with waterproof headlamps, laser distance meters, and climbing ropes, six student researchers descended into the limestone sinkholes each morning to chart previously undocumented underground river passages.\n\nOn the fourth day, while we were surveying a deep gallery nearly two kilometers from the entrance, an unexpected torrential rainstorm struck the surface above. Within minutes, muddy runoff surged through the narrow vertical shafts, and a sudden flash flood trapped us inside the main chamber for twelve hours. We climbed onto a high limestone ledge well above the rising waterline, rationed our emergency energy bars, and conserved our battery lamps while monitoring the water level.\n\nBy early the next morning, the floodwaters receded enough for our team to wade safely back toward the exit shaft, where local rescue volunteers were waiting with warm blankets and hot tea. That harrowing ordeal taught every member of our team the importance of strict weather monitoring before entering karst cave systems.",
    q: "What is the primary communicative purpose of a recount text such as the passage above?",
    opts: [
      "To retell past events or personal experiences in chronological order",
      "To argue for stricter environmental regulations in karst regions",
      "To explain the geological formation of limestone caves scientifically",
      "To instruct cavers on how to use climbing harnesses safely"
    ],
    ans: 0,
    whyRight: "Recount texts retell past events sequentially.",
    wrongDiag: { 1: "Arguing regulations belongs to exposition.", 2: "Scientific explanation belongs to explanation text.", 3: "Instruction belongs to procedure text." }
  },
  {
    id: "QBING_E22",
    topic: "RECOUNT TEXT",
    passage: "Last summer, our university speleology expedition team spent three weeks mapping the subterranean caverns of Gunung Kidul in Yogyakarta. Equipped with waterproof headlamps, laser distance meters, and climbing ropes, six student researchers descended into the limestone sinkholes each morning to chart previously undocumented underground river passages.\n\nOn the fourth day, while we were surveying a deep gallery nearly two kilometers from the entrance, an unexpected torrential rainstorm struck the surface above. Within minutes, muddy runoff surged through the narrow vertical shafts, and a sudden flash flood trapped us inside the main chamber for twelve hours. We climbed onto a high limestone ledge well above the rising waterline, rationed our emergency energy bars, and conserved our battery lamps while monitoring the water level.\n\nBy early the next morning, the floodwaters receded enough for our team to wade safely back toward the exit shaft, where local rescue volunteers were waiting with warm blankets and hot tea. That harrowing ordeal taught every member of our team the importance of strict weather monitoring before entering karst cave systems.",
    q: "How long was the expedition team trapped inside the main chamber?",
    opts: [
      "Twelve hours",
      "Three weeks",
      "Four days",
      "Twenty-four hours"
    ],
    ans: 0,
    whyRight: "The text states the flash flood trapped them for twelve hours.",
    wrongDiag: { 1: "Three weeks was the total expedition duration.", 2: "Fourth day was when the flood happened.", 3: "Twenty-four hours is not mentioned." }
  },
  {
    id: "QBING_E23",
    topic: "DESCRIPTIVE TEXT",
    passage: "The Komodo dragon (Varanus komodoensis) is the largest living species of lizard, endemic to a handful of volcanic islands in eastern Indonesia, including Komodo, Rinca, and Flores. Easily recognizable by its flat head, bowed legs, and long, thick tail covered in armored scales, an adult specimen routinely reaches up to three meters in length and weighs around seventy kilograms.\n\nIts rugged skin is reinforced with tiny bony deposits called osteoderms that act as natural chainmail, protecting the reptile during territorial clashes with rival dragons. A Komodo dragon also possesses a long, deeply forked yellow tongue that samples airborne scent particles, allowing it to detect carrion from several kilometers away.\n\nAs an apex ambush predator, the reptile relies on camouflage, serrated teeth, and venom glands that lower blood pressure and prevent blood clotting in its prey. Despite its massive bulk, a Komodo dragon can sprint at speeds of up to twenty kilometers per hour in short bursts when pursuing deer or wild boar.",
    q: "Which tense is predominantly used in descriptive texts to state permanent characteristics?",
    opts: [
      "Simple Present Tense",
      "Past Perfect Tense",
      "Future Continuous Tense",
      "Past Progressive Tense"
    ],
    ans: 0,
    whyRight: "Simple present tense is used to describe facts and permanent traits.",
    wrongDiag: { 1: "Past perfect describes completed past actions before another past event.", 2: "Future continuous describes ongoing future events.", 3: "Past progressive describes ongoing past events." }
  },
  {
    id: "QBING_E24",
    topic: "DESCRIPTIVE TEXT",
    passage: "The Komodo dragon (Varanus komodoensis) is the largest living species of lizard, endemic to a handful of volcanic islands in eastern Indonesia, including Komodo, Rinca, and Flores. Easily recognizable by its flat head, bowed legs, and long, thick tail covered in armored scales, an adult specimen routinely reaches up to three meters in length and weighs around seventy kilograms.\n\nIts rugged skin is reinforced with tiny bony deposits called osteoderms that act as natural chainmail, protecting the reptile during territorial clashes with rival dragons. A Komodo dragon also possesses a long, deeply forked yellow tongue that samples airborne scent particles, allowing it to detect carrion from several kilometers away.\n\nAs an apex ambush predator, the reptile relies on camouflage, serrated teeth, and venom glands that lower blood pressure and prevent blood clotting in its prey. Despite its massive bulk, a Komodo dragon can sprint at speeds of up to twenty kilometers per hour in short bursts when pursuing deer or wild boar.",
    q: "Which physical feature of the Komodo dragon is mentioned in the text?",
    opts: [
      "A long, thick tail covered in armored scales",
      "Brightly colored wings used for short-distance gliding",
      "A venomous stinger located at the tip of its snout",
      "Soft fur that changes color during winter months"
    ],
    ans: 0,
    whyRight: "The passage mentions its flat head, bowed legs, and long, thick tail covered in armored scales.",
    wrongDiag: { 1: "Komodo dragons do not have wings.", 2: "They do not have a stinger on their snout.", 3: "Reptiles have scales, not fur." }
  },
  {
    id: "QBING_E25",
    topic: "EXPLANATION TEXT",
    passage: "Tsunamis are series of enormously long ocean waves generated when a massive volume of water is rapidly displaced, typically caused by undersea earthquakes along tectonic plate boundaries. Unlike ordinary wind-driven surface waves that only disturb the uppermost layer of the sea, a tsunami moves the entire water column from the ocean floor to the surface.\n\nWhen an oceanic tectonic plate suddenly thrusts upward or subsides during a megathrust fault rupture, the overlying seawater is pushed upward, creating a broad swell that radiates outward at speeds exceeding 800 kilometers per hour in deep water. Out in the open ocean, these waves often measure less than one meter in height and pass unnoticed beneath ships.\n\nHowever, as the tsunami approaches shallow coastal waters, the decreasing depth slows the front of the wave while the water behind it piles up rapidly. This shoaling effect compresses the wavelength and amplifies the wave height dramatically, sending towering walls of water surging far inland.",
    q: "What is the main focus of an explanation text like this excerpt?",
    opts: [
      "Explaining how and why natural or social phenomena occur",
      "Persuading citizens to donate money to disaster relief funds",
      "Narrating a fictional survival story during a coastal storm",
      "Reviewing a documentary film about oceanography"
    ],
    ans: 0,
    whyRight: "Explanation texts focus on the processes behind how or why phenomena happen.",
    wrongDiag: { 1: "Persuading to donate is hortatory.", 2: "Fictional survival is narrative.", 3: "Reviewing films is review text." }
  },
  {
    id: "QBING_E26",
    topic: "EXPLANATION TEXT",
    passage: "Tsunamis are series of enormously long ocean waves generated when a massive volume of water is rapidly displaced, typically caused by undersea earthquakes along tectonic plate boundaries. Unlike ordinary wind-driven surface waves that only disturb the uppermost layer of the sea, a tsunami moves the entire water column from the ocean floor to the surface.\n\nWhen an oceanic tectonic plate suddenly thrusts upward or subsides during a megathrust fault rupture, the overlying seawater is pushed upward, creating a broad swell that radiates outward at speeds exceeding 800 kilometers per hour in deep water. Out in the open ocean, these waves often measure less than one meter in height and pass unnoticed beneath ships.\n\nHowever, as the tsunami approaches shallow coastal waters, the decreasing depth slows the front of the wave while the water behind it piles up rapidly. This shoaling effect compresses the wavelength and amplifies the wave height dramatically, sending towering walls of water surging far inland.",
    q: "According to the passage, what typically causes the rapid displacement of water that generates a tsunami?",
    opts: [
      "Undersea earthquakes along tectonic plate boundaries",
      "Strong seasonal monsoon winds blowing across the ocean",
      "Gravitational pull from passing comets in the solar system",
      "Excessive commercial shipping traffic in deep waters"
    ],
    ans: 0,
    whyRight: "The passage states it is typically caused by undersea earthquakes along tectonic plate boundaries.",
    wrongDiag: { 1: "Monsoon winds cause surface waves, not tsunamis.", 2: "Comets are not mentioned.", 3: "Shipping traffic does not cause tsunamis." }
  },
  {
    id: "QBING_E27",
    topic: "PASSIVE VOICE",
    passage: "For more than four centuries, a rare fourteenth-century illuminated palm-leaf manuscript remained hidden inside a damp monastery vault, suffering severe fungal decay and insect damage along its fragile bindings. Last year, the ancient manuscript was meticulously restored by a team of conservators before it was displayed in the national museum. Specialists spent eight months stabilizing the brittle fibers under stereo microscopes and applying non-acidic Japanese tissue to reinforce each torn folio.",
    q: "Why is the passive voice used in the sentence above?",
    opts: [
      "To emphasize the action and the object receiving the action rather than the doer",
      "To express a hypothetical condition that never happened in the past",
      "To give a direct command to the museum visitors",
      "To indicate an action that will happen in the distant future"
    ],
    ans: 0,
    whyRight: "Passive voice highlights the object ('The ancient manuscript') and the restoration process.",
    wrongDiag: { 1: "Hypothetical conditions use conditionals.", 2: "Commands use imperative mood.", 3: "Future actions use future tense." }
  },
  {
    id: "QBING_E28",
    topic: "PASSIVE VOICE",
    passage: "For more than four centuries, a rare fourteenth-century illuminated palm-leaf manuscript remained hidden inside a damp monastery vault, suffering severe fungal decay and insect damage along its fragile bindings. Last year, the ancient manuscript was meticulously restored by a team of conservators before it was displayed in the national museum. Specialists spent eight months stabilizing the brittle fibers under stereo microscopes and applying non-acidic Japanese tissue to reinforce each torn folio.",
    q: "Who carried out the restoration of the ancient manuscript?",
    opts: [
      "A team of conservators",
      "A group of university students",
      "The museum security guards",
      "An independent art collector"
    ],
    ans: 0,
    whyRight: "The phrase 'by a team of conservators' identifies the agent performing the action.",
    wrongDiag: { 1: "Students are not mentioned.", 2: "Security guards are not mentioned.", 3: "Art collectors are not mentioned." }
  },
  {
    id: "QBING_E29",
    topic: "ANNOUNCEMENT TEXT",
    passage: "AIRPORT TERMINAL BOARDING ADVISORY\n\nAttention all passengers holding tickets for Garuda Indonesia Flight GA-402 bound for Ngurah Rai International Airport, Denpasar,\n\nPlease be advised that Flight GA-402 bound for Denpasar has been delayed by forty-five minutes due to inclement weather conditions at the destination airport. Heavy crosswinds and low cloud visibility over southern Bali have temporarily slowed runway arrivals, requiring air traffic control to space incoming flights at wider intervals.\n\nBoarding at Gate B4 will now begin at 15:15 WIB instead of the originally scheduled 14:30 WIB. Complimentary refreshment vouchers are available at the Gate B4 service desk upon presentation of your boarding pass. We appreciate your patience and understanding.",
    q: "What is the primary purpose of this announcement?",
    opts: [
      "To inform passengers about a schedule delay and the reason behind it",
      "To advertise discounted vacation packages to Bali",
      "To recruit new flight attendants for international routes",
      "To complain about airline customer service standards"
    ],
    ans: 0,
    whyRight: "Announcements deliver official public information clearly and concisely.",
    wrongDiag: { 1: "It is not an advertisement.", 2: "It is not a job vacancy.", 3: "It is not a complaint." }
  },
  {
    id: "QBING_E30",
    topic: "ANNOUNCEMENT TEXT",
    passage: "AIRPORT TERMINAL BOARDING ADVISORY\n\nAttention all passengers holding tickets for Garuda Indonesia Flight GA-402 bound for Ngurah Rai International Airport, Denpasar,\n\nPlease be advised that Flight GA-402 bound for Denpasar has been delayed by forty-five minutes due to inclement weather conditions at the destination airport. Heavy crosswinds and low cloud visibility over southern Bali have temporarily slowed runway arrivals, requiring air traffic control to space incoming flights at wider intervals.\n\nBoarding at Gate B4 will now begin at 15:15 WIB instead of the originally scheduled 14:30 WIB. Complimentary refreshment vouchers are available at the Gate B4 service desk upon presentation of your boarding pass. We appreciate your patience and understanding.",
    q: "What caused the delay of Flight GA-402?",
    opts: [
      "Inclement weather conditions at the destination airport",
      "A mechanical failure in the aircraft's navigation system",
      "Late arrival of the cabin crew from a previous flight",
      "Air traffic control congestion at the departure terminal"
    ],
    ans: 0,
    whyRight: "The announcement explicitly cites inclement weather conditions at the destination airport.",
    wrongDiag: { 1: "Mechanical failure is not mentioned.", 2: "Cabin crew delay is not mentioned.", 3: "Air traffic congestion is not mentioned." }
  },
  {
    id: "QBING_E31",
    topic: "ANALYTICAL EXPOSITION",
    passage: "Rapid urbanization and surging vehicle ownership have turned metropolitan traffic congestion and toxic smog into pressing public health emergencies across Southeast Asia. Transitioning from fossil-fuel fleets to clean transport is no longer a distant environmental ideal but an immediate necessity.\n\nElectric vehicles are crucial for reducing urban air pollution. Unlike internal combustion engines, they produce zero tailpipe emissions during operation, eliminating localized releases of nitrogen oxides, carbon monoxide, and fine particulate matter along crowded commuter corridors.\n\nMoreover, when paired with expanding solar and wind power grids, electric cars drastically reduce lifetime greenhouse gas footprints while cutting noise pollution in residential districts. Consequently, accelerating electric vehicle adoption stands as one of the most effective strategies for creating breathable, sustainable cities.",
    q: "What is the primary function of the thesis statement in an analytical exposition text?",
    opts: [
      "To introduce the author's main point of view or position on an issue",
      "To provide a detailed step-by-step recipe for manufacturing batteries",
      "To tell a fictional story about a road trip across the country",
      "To list historical dates of automobile inventions chronologically"
    ],
    ans: 0,
    whyRight: "The thesis statement introduces the author's position or viewpoint on the topic.",
    wrongDiag: { 1: "Manufacturing recipes belong to procedures.", 2: "Fictional road trips belong to narratives.", 3: "Historical dates belong to recounts." }
  },
  {
    id: "QBING_E32",
    topic: "ANALYTICAL EXPOSITION",
    passage: "Rapid urbanization and surging vehicle ownership have turned metropolitan traffic congestion and toxic smog into pressing public health emergencies across Southeast Asia. Transitioning from fossil-fuel fleets to clean transport is no longer a distant environmental ideal but an immediate necessity.\n\nElectric vehicles are crucial for reducing urban air pollution. Unlike internal combustion engines, they produce zero tailpipe emissions during operation, eliminating localized releases of nitrogen oxides, carbon monoxide, and fine particulate matter along crowded commuter corridors.\n\nMoreover, when paired with expanding solar and wind power grids, electric cars drastically reduce lifetime greenhouse gas footprints while cutting noise pollution in residential districts. Consequently, accelerating electric vehicle adoption stands as one of the most effective strategies for creating breathable, sustainable cities.",
    q: "According to the passage, why are electric vehicles considered beneficial for urban areas?",
    opts: [
      "They produce zero tailpipe emissions during operation",
      "They are completely silent and eliminate all traffic noise",
      "They can travel faster than any other vehicle type",
      "They do not require any maintenance or recharging"
    ],
    ans: 0,
    whyRight: "The text states they produce zero tailpipe emissions during operation.",
    wrongDiag: { 1: "Noise elimination is not mentioned.", 2: "Speed is not mentioned.", 3: "Maintenance-free is factually incorrect." }
  },
  {
    id: "QBING_E33",
    topic: "HORTATORY EXPOSITION",
    passage: "Young people today spend hours every day scrolling through social media feeds, short-form videos, and unverified online forums, yet many lack the analytical tools to distinguish credible journalism from algorithmic misinformation or financial scams.\n\nTo address this vulnerability, schools should implement mandatory digital literacy classes for all students. In today's interconnected world, navigating online information safely is a fundamental life skill that cannot be left to chance or informal trial and error.\n\nThrough structured coursework, teachers can train adolescents to verify primary sources, recognize deepfake manipulation, protect personal data privacy, and engage in respectful civic discourse online. Education ministries and school boards must therefore integrate comprehensive digital literacy modules into the core secondary curriculum immediately.",
    q: "What distinguishes a hortatory exposition from an analytical exposition?",
    opts: [
      "A hortatory exposition concludes with a recommendation or call to action ('Should/ought to')",
      "A hortatory exposition tells a story with a beginning, middle, and end",
      "A hortatory exposition only uses numbers and statistical tables",
      "A hortatory exposition focuses exclusively on cooking recipes"
    ],
    ans: 0,
    whyRight: "Hortatory expositions aim to persuade readers to take action through recommendations.",
    wrongDiag: { 1: "Storytelling belongs to narratives.", 2: "Statistical tables belong to reports.", 3: "Cooking recipes belong to procedures." }
  },
  {
    id: "QBING_E34",
    topic: "HORTATORY EXPOSITION",
    passage: "Young people today spend hours every day scrolling through social media feeds, short-form videos, and unverified online forums, yet many lack the analytical tools to distinguish credible journalism from algorithmic misinformation or financial scams.\n\nTo address this vulnerability, schools should implement mandatory digital literacy classes for all students. In today's interconnected world, navigating online information safely is a fundamental life skill that cannot be left to chance or informal trial and error.\n\nThrough structured coursework, teachers can train adolescents to verify primary sources, recognize deepfake manipulation, protect personal data privacy, and engage in respectful civic discourse online. Education ministries and school boards must therefore integrate comprehensive digital literacy modules into the core secondary curriculum immediately.",
    q: "What recommendation is made in the passage?",
    opts: [
      "Implementing mandatory digital literacy classes for all students",
      "Banning all electronic devices from school premises completely",
      "Replacing traditional books with physical newspapers",
      "Extending summer vacation periods for teachers and students"
    ],
    ans: 0,
    whyRight: "The text recommends implementing mandatory digital literacy classes.",
    wrongDiag: { 1: "Banning devices contradicts digital literacy.", 2: "Newspapers are not mentioned.", 3: "Summer extensions are irrelevant." }
  },
  {
    id: "QBING_E35",
    topic: "EXPLANATION TEXT",
    passage: "Rain is a vital component of Earth's hydrological cycle, replenishing freshwater rivers, groundwater aquifers, and agricultural soil across every continent. While rainfall feels effortless when droplets fall from overcast skies, it is the product of continuous thermodynamic processes in the lower atmosphere.\n\nRain is formed when warm, moist air rises into the atmosphere, cools, and condenses into water droplets that cluster together to form clouds. As solar radiation heats oceans, lakes, and forests, liquid water evaporates into invisible water vapor and ascends via convection currents or mountain slopes into colder altitudes.\n\nInside developing clouds, microscopic water droplets collide and merge around tiny dust or pollen particles through a process called coalescence. Once these droplets grow heavy enough to overcome upward air currents, gravity pulls them downward toward Earth's surface as precipitation.",
    q: "What is the primary linguistic feature of an explanation text regarding tense usage?",
    opts: [
      "The heavy use of simple present tense to describe natural processes",
      "The exclusive use of past tense to describe mythical legends",
      "The use of future continuous tense for future weather predictions",
      "The use of imperative verbs to command the reader"
    ],
    ans: 0,
    whyRight: "Explanation texts use simple present tense to describe timeless scientific processes.",
    wrongDiag: { 1: "Past tense belongs to narratives and recounts.", 2: "Future tense is for future predictions.", 3: "Imperative verbs belong to procedures." }
  },
  {
    id: "QBING_E36",
    topic: "EXPLANATION TEXT",
    passage: "Rain is a vital component of Earth's hydrological cycle, replenishing freshwater rivers, groundwater aquifers, and agricultural soil across every continent. While rainfall feels effortless when droplets fall from overcast skies, it is the product of continuous thermodynamic processes in the lower atmosphere.\n\nRain is formed when warm, moist air rises into the atmosphere, cools, and condenses into water droplets that cluster together to form clouds. As solar radiation heats oceans, lakes, and forests, liquid water evaporates into invisible water vapor and ascends via convection currents or mountain slopes into colder altitudes.\n\nInside developing clouds, microscopic water droplets collide and merge around tiny dust or pollen particles through a process called coalescence. Once these droplets grow heavy enough to overcome upward air currents, gravity pulls them downward toward Earth's surface as precipitation.",
    q: "What happens to warm, moist air as it rises into the atmosphere?",
    opts: [
      "It cools and condenses into water droplets",
      "It heats up and transforms into burning plasma",
      "It freezes instantly into solid blocks of ice",
      "It dissolves completely into invisible gases"
    ],
    ans: 0,
    whyRight: "The text states it cools and condenses into water droplets.",
    wrongDiag: { 1: "Plasma is incorrect.", 2: "Instant freezing into blocks of ice is incorrect.", 3: "Dissolving into invisible gases is incorrect." }
  },
  {
    id: "QBING_E37",
    topic: "BIOGRAPHY TEXT",
    passage: "Marie Curie was a pioneering physicist and chemist who conducted groundbreaking research on radioactivity during the late nineteenth and early twentieth centuries. Born Maria Sklodowska in Warsaw, Poland, in 1867, she moved to Paris to study mathematics and physics at the Sorbonne despite severe financial hardship.\n\nWorking alongside her husband Pierre Curie in a modest laboratory shed, she processed tons of pitchblende ore to isolate two previously unknown radioactive elements: polonium and radium. Her meticulous measurements demonstrated that radioactivity was an atomic property rather than the result of chemical molecular interactions.\n\nShe remains the only person to win Nobel Prizes in two different scientific fields—receiving the 1903 Nobel Prize in Physics and the 1911 Nobel Prize in Chemistry—and later pioneered mobile X-ray units to treat wounded soldiers during World War I.",
    q: "What text structure category does a biography belong to?",
    opts: [
      "Recount text, detailing someone's life history in chronological order",
      "Procedure text, explaining how to perform a chemical experiment",
      "Analytical exposition, arguing against nuclear energy",
      "Descriptive text, describing an inanimate object"
    ],
    ans: 0,
    whyRight: "Biographies recount historical facts and life events of an individual chronologically.",
    wrongDiag: { 1: "Procedure is for instructions.", 2: "Analytical exposition argues viewpoints.", 3: "Descriptive text focuses on objects or places." }
  },
  {
    id: "QBING_E38",
    topic: "BIOGRAPHY TEXT",
    passage: "Marie Curie was a pioneering physicist and chemist who conducted groundbreaking research on radioactivity during the late nineteenth and early twentieth centuries. Born Maria Sklodowska in Warsaw, Poland, in 1867, she moved to Paris to study mathematics and physics at the Sorbonne despite severe financial hardship.\n\nWorking alongside her husband Pierre Curie in a modest laboratory shed, she processed tons of pitchblende ore to isolate two previously unknown radioactive elements: polonium and radium. Her meticulous measurements demonstrated that radioactivity was an atomic property rather than the result of chemical molecular interactions.\n\nShe remains the only person to win Nobel Prizes in two different scientific fields—receiving the 1903 Nobel Prize in Physics and the 1911 Nobel Prize in Chemistry—and later pioneered mobile X-ray units to treat wounded soldiers during World War I.",
    q: "In which scientific fields did Marie Curie win her Nobel Prizes?",
    opts: [
      "Physics and chemistry",
      "Biology and medicine",
      "Astronomy and mathematics",
      "Geology and meteorology"
    ],
    ans: 0,
    whyRight: "The text explicitly identifies her as a physicist and chemist who won in two different scientific fields.",
    wrongDiag: { 1: "Biology and medicine are incorrect.", 2: "Astronomy and mathematics are incorrect.", 3: "Geology and meteorology are incorrect." }
  },
  {
    id: "QBING_E39",
    topic: "NARRATIVE TEXT",
    passage: "Far beneath the sunlit surface of the restless sea, where coral palaces glowed with bioluminescent pearls and schools of silver fish danced through swaying kelp forests, lived the youngest daughter of the Sea King. Unlike her five older sisters, who delighted in collecting sunken treasures from ancient shipwrecks, she spent her quiet hours tending a garden of crimson sea blossoms beside a marble statue salvaged from the world above.\n\nOn the night of her fifteenth birthday, granted permission at last to swim to the surface, the little mermaid gazed up at the starry night sky, yearning to explore the vast human world beyond the crashing waves of her ocean kingdom. In the distance, lanterns flickered aboard a grand wooden vessel, carrying a young prince whose laughter echoed across the calm water—little knowing that a sudden midnight tempest was already gathering on the horizon.",
    q: "What narrative element is typically introduced in the initial paragraphs of a story?",
    opts: [
      "Orientation (introducing characters, setting, and time)",
      "Resolution (the final happy or tragic outcome)",
      "Coda (moral lesson summary at the very end)",
      "Reiteration (reaffirming a thesis statement)"
    ],
    ans: 0,
    whyRight: "Orientation sets the scene and introduces characters at the beginning of a narrative.",
    wrongDiag: { 1: "Resolution occurs at the end.", 2: "Coda is a closing remark.", 3: "Reiteration belongs to expositions." }
  },
  {
    id: "QBING_E40",
    topic: "NARRATIVE TEXT",
    passage: "Far beneath the sunlit surface of the restless sea, where coral palaces glowed with bioluminescent pearls and schools of silver fish danced through swaying kelp forests, lived the youngest daughter of the Sea King. Unlike her five older sisters, who delighted in collecting sunken treasures from ancient shipwrecks, she spent her quiet hours tending a garden of crimson sea blossoms beside a marble statue salvaged from the world above.\n\nOn the night of her fifteenth birthday, granted permission at last to swim to the surface, the little mermaid gazed up at the starry night sky, yearning to explore the vast human world beyond the crashing waves of her ocean kingdom. In the distance, lanterns flickered aboard a grand wooden vessel, carrying a young prince whose laughter echoed across the calm water—little knowing that a sudden midnight tempest was already gathering on the horizon.",
    q: "Where did the little mermaid live according to the passage?",
    opts: [
      "In an ocean kingdom",
      "In a high mountain castle",
      "In a bustling desert town",
      "On a floating cloud city"
    ],
    ans: 0,
    whyRight: "The text states she lived in her ocean kingdom.",
    wrongDiag: { 1: "Mountain castle is incorrect.", 2: "Desert town is incorrect.", 3: "Cloud city is incorrect." }
  },
  {
    id: "QBING_E41",
    topic: "GRAMMAR AND TENSES",
    passage: "Heavy blizzards had battered the northern mountain pass for three consecutive days, severing power lines and burying rural roads under several meters of drifted snow. Emergency responders from the regional alpine patrol departed at dawn with tracked snowmobiles and thermal blankets to check on elderly residents living in remote timber cabins. By the time the rescue team arrived at the isolated cabin, the heavy snowstorm had completely blocked all entry points, forcing rescuers to shovel through a two-meter snowbank to reach the front porch.",
    q: "What tense is used in the clause 'had completely blocked', and why?",
    opts: [
      "Past Perfect Tense, to show an action completed before another past action",
      "Simple Past Tense, to indicate a single action happening right now",
      "Present Perfect Tense, to show an action continuing into the present",
      "Future Perfect Tense, to describe an event happening next week"
    ],
    ans: 0,
    whyRight: "Past perfect ('had blocked') denotes an action finished before another past event ('arrived').",
    wrongDiag: { 1: "Simple past is for current or general past actions.", 2: "Present perfect connects past to present.", 3: "Future perfect is for future timelines." }
  },
  {
    id: "QBING_E42",
    topic: "GRAMMAR AND PASSIVE",
    passage: "During a joint biodiversity survey conducted along an uncharted tributary of the upper Amazon basin, international ecologists collected hundreds of leaf, bark, and blossom specimens from canopy trees towering forty meters above the forest floor. Following weeks of genetic sequencing and morphological comparison at the regional herbarium, a new botanical species was discovered by researchers deep inside the Amazon rainforest last month. Scientists noted that the rare flowering orchid produces unique aromatic compounds with promising pharmaceutical applications.",
    q: "What is the subject of the passive sentence above?",
    opts: [
      "A new botanical species",
      "Researchers",
      "The Amazon rainforest",
      "Last month"
    ],
    ans: 0,
    whyRight: "In a passive sentence, the object of the active sentence becomes the subject ('A new botanical species').",
    wrongDiag: { 1: "Researchers are the agents performing the action.", 2: "Amazon rainforest is the location.", 3: "Last month is the time marker." }
  },
  {
    id: "QBING_E43",
    topic: "CAUSATIVE VERBS",
    passage: "After three years of archival research and late-night drafting, Dr. Helena Vance finally completed the final chapter of her historical biography on nineteenth-century maritime explorers. Recognizing that dense academic prose could easily contain subtle structural errors or inconsistent citations, she decided to seek professional editorial oversight. Before submitting the manuscript to the publisher, the author had her editor review every chapter for grammatical consistency, factual clarity, and stylistic flow.",
    q: "What grammatical structure is exemplified by 'had her editor review'?",
    opts: [
      "Causative verb structure ('have someone do something')",
      "Passive voice construction with modal verbs",
      "Conditional sentence type 3 structure",
      "Direct quotation formatting"
    ],
    ans: 0,
    whyRight: "'Have + person + base verb' is a causative structure meaning to cause someone to do a task.",
    wrongDiag: { 1: "It is not passive voice.", 2: "It is not a conditional.", 3: "It is not direct quotation." }
  },
  {
    id: "QBING_E44",
    topic: "RELATIVE CLAUSES",
    passage: "The city's newly inaugurated waterfront cultural district has drawn widespread praise from urban planners and environmental engineers for its low-carbon architecture and natural daylighting atrium. Built on the site of a former industrial shipyard, the landmark structure features solar-panel roof canopies and rainwater harvesting gardens. The architect who designed the modern art museum received an international award for sustainable urban planning during last week's global design summit in Copenhagen.",
    q: "What is the function of the relative clause 'who designed the modern art museum'?",
    opts: [
      "To identify and modify the noun 'The architect'",
      "To state the time when the award ceremony took place",
      "To express a strong personal emotion or exclamation",
      "To link two independent sentences with opposite meanings"
    ],
    ans: 0,
    whyRight: "Relative clauses introduced by 'who' provide identifying information about the preceding noun.",
    wrongDiag: { 1: "It does not state time.", 2: "It does not express emotion.", 3: "It modifies a noun, not links independent clauses as a conjunction." }
  },
  {
    id: "QBING_E45",
    topic: "DEGREES OF COMPARISON",
    passage: "Rising along the border between Nepal and the Tibet Autonomous Region of China, the Himalayas contain dozens of towering summits that have tested human endurance for over a century. Standing at 8,848.86 meters above sea level in the thin, freezing air of the death zone, Mount Everest is higher than any other mountain peak in the world, making it the supreme challenge for mountaineers. Even experienced high-altitude climbers must spend weeks acclimatizing at base camps before attempting the final ascent.",
    q: "Which degree of comparison is used in the phrase 'higher than'?",
    opts: [
      "Comparative degree",
      "Superlative degree",
      "Positive degree",
      "Absolute degree"
    ],
    ans: 0,
    whyRight: "'Higher than' compares two things (or one thing against others) using the comparative form.",
    wrongDiag: { 1: "Superlative uses 'highest'.", 2: "Positive uses 'high'.", 3: "Absolute degree is not a standard grammatical term." }
  },
  {
    id: "QBING_E46",
    topic: "DIRECT AND INDIRECT SPEECH",
    passage: "Art historians, journalists, and museum patrons gathered inside the main rotunda of the National Gallery on Thursday afternoon for a press preview of the newly restored Baroque painting collection. After thanking the international conservation team and private donors who funded the two-year restoration project, the curator announced, 'The exhibition will open to the public on Friday morning.' Timed entry tickets will be available free of charge throughout the opening weekend.",
    q: "If converted into indirect (reported) speech, how should the sentence begin?",
    opts: [
      "The curator announced that the exhibition would open...",
      "The curator announced that the exhibition will open...",
      "The curator asked if the exhibition opens...",
      "The curator told that the exhibition opens..."
    ],
    ans: 0,
    whyRight: "In reported speech, present/future modals shift back ('will' becomes 'would') and pronouns adjust.",
    wrongDiag: { 1: "Failing to backshift 'will' to 'would' is incorrect.", 2: "It is a statement, not a question.", 3: "'Told' requires an object." }
  },
  {
    id: "QBING_E47",
    topic: "GERUNDS AND INFINITIVES",
    passage: "Facing an urgent public health inquiry into contaminated municipal groundwater samples, environmental chemists worked round the clock in the toxicology wing to calibrate mass spectrometers and validate trace-metal readings. Despite temporary equipment glitches and a surge in incoming water vials from neighboring districts, the research team managed to complete the laboratory analysis before the strict deadline expired, delivering a verified report to city officials at 4:45 PM.",
    q: "What follows the verb 'managed' in the sentence?",
    opts: [
      "An infinitive with 'to' ('to complete')",
      "A gerund ending in '-ing'",
      "A bare infinitive without 'to'",
      "A past participle verb form"
    ],
    ans: 0,
    whyRight: "The verb 'manage' is grammatically followed by an infinitive with 'to'.",
    wrongDiag: { 1: "Gerunds do not follow manage directly.", 2: "Bare infinitives are incorrect here.", 3: "Past participles are incorrect here." }
  },
  {
    id: "QBING_E48",
    topic: "CONJUNCTIONS",
    passage: "Thousands of music fans had traveled from across the country to attend the annual summer symphony festival held in the open-air amphitheater beside the lake. Although the weather forecast predicted heavy thunderstorms, the outdoor concert proceeded successfully without interruption, as the dark storm clouds drifted harmlessly north of the valley just before the orchestra took the stage.",
    q: "What logical relationship does the conjunction 'Although' establish in the sentence?",
    opts: [
      "Concession or contrast between two clauses",
      "Strict chronological sequence of events",
      "Direct cause and effect consequence",
      "Spatial location and distance"
    ],
    ans: 0,
    whyRight: "'Although' introduces a concessive clause indicating contrast or unexpected outcome.",
    wrongDiag: { 1: "It does not show chronological sequence.", 2: "It shows contrast, not direct cause.", 3: "It does not indicate spatial location." }
  },
  {
    id: "QBING_E49",
    topic: "MODAL VERBS",
    passage: "UNIVERSITY CHEMISTRY DEPARTMENT — LABORATORY SAFETY PROTOCOL\n\nEvery undergraduate and graduate researcher working inside the organic synthesis and analytical chemistry laboratories must strictly observe institutional biosafety and chemical hygiene standards. Because volatile solvents and corrosive acids pose severe risks of splash injury, all laboratory personnel must wear safety goggles and protective gloves while handling chemical reagents. Failure to comply with personal protective equipment regulations will result in immediate suspension of laboratory access.",
    q: "What does the modal verb 'must' express in this institutional instruction?",
    opts: [
      "Strong obligation or strict necessity",
      "A weak possibility or optional preference",
      "Past ability or physical skill",
      "Polite permission or request"
    ],
    ans: 0,
    whyRight: "'Must' expresses strong obligation or requirement in rules and regulations.",
    wrongDiag: { 1: "It is not optional.", 2: "It does not express past ability.", 3: "It is a strict rule, not polite permission." }
  },
  {
    id: "QBING_E50",
    topic: "VOCABULARY CONTEXT",
    passage: "For over twenty years, border disputes and unresolved water-sharing disagreements had strained diplomatic relations between the two neighboring nations, halting cross-border trade and joint infrastructure projects. Following months of closed-door mediation facilitated by neutral envoys, negotiators finally signed a comprehensive accord on Tuesday afternoon. The diplomatic summit resulted in a significant breakthrough, easing tensions that had persisted between the neighboring nations for decades.",
    q: "What is the closest synonym for the word 'breakthrough' as used in the passage?",
    opts: [
      "A major progress or successful advancement",
      "A sudden physical collapse of a building",
      "A financial bankruptcy or monetary loss",
      "A temporary pause in musical performance"
    ],
    ans: 0,
    whyRight: "A breakthrough refers to a major achievement or progress in overcoming a difficulty.",
    wrongDiag: { 1: "Physical collapse is incorrect.", 2: "Financial bankruptcy is incorrect.", 3: "Musical pause is incorrect." }
  },
  {
    id: "QBING_E51",
    topic: "NARRATIVE TEXT",
    passage: "Deep within the whispering woods of Eldoria, where ancient silver-barked trees wove a canopy so thick that midday sunlight fell only in pale emerald ribbons, lived a lonely woodcutter named Rowan. Every morning at dawn, he walked the quiet mossy trails collecting fallen branches, accompanied only by the distant calls of woodland thrushes and the murmur of a hidden brook.\n\nOne crisp autumn morning, while searching near the moss-covered ruins of an old stone shrine, Rowan stumbled upon a glowing silver feather half-buried in the moss. When he lifted it gently from the damp earth, the feather pulsed with a warm, rhythmic luminescence and hummed like a distant harp string, illuminating faint runic markings carved into the stones nearby—markings that pointed toward the forbidden northern peaks.",
    q: "What is the primary function of introducing a mysterious object like the glowing silver feather in a narrative opening?",
    opts: [
      "To spark curiosity and establish an intriguing plot hook for the readers",
      "To present statistical data about feather weights in medieval times",
      "To instruct readers on how to harvest feathers from birds safely",
      "To argue for the protection of endangered forest wildlife species"
    ],
    ans: 0,
    whyRight: "Mysterious elements in narrative openings act as hooks to engage the reader's curiosity.",
    wrongDiag: { 1: "Statistical data belongs to reports.", 2: "Instructions belong to procedures.", 3: "Argumentation belongs to exposition." }
  },
  {
    id: "QBING_E52",
    topic: "NARRATIVE TEXT",
    passage: "Deep within the whispering woods of Eldoria, where ancient silver-barked trees wove a canopy so thick that midday sunlight fell only in pale emerald ribbons, lived a lonely woodcutter named Rowan. Every morning at dawn, he walked the quiet mossy trails collecting fallen branches, accompanied only by the distant calls of woodland thrushes and the murmur of a hidden brook.\n\nOne crisp autumn morning, while searching near the moss-covered ruins of an old stone shrine, Rowan stumbled upon a glowing silver feather half-buried in the moss. When he lifted it gently from the damp earth, the feather pulsed with a warm, rhythmic luminescence and hummed like a distant harp string, illuminating faint runic markings carved into the stones nearby—markings that pointed toward the forbidden northern peaks.",
    q: "Where did the woodcutter find the silver feather?",
    opts: [
      "Half-buried in the moss within the whispering woods of Eldoria",
      "At the very top of a royal palace clock tower",
      "Floating in the middle of a saltwater ocean current",
      "Inside a locked chest at a metropolitan bank"
    ],
    ans: 0,
    whyRight: "The text explicitly states it was half-buried in the moss in the whispering woods.",
    wrongDiag: { 1: "Palace clock tower is incorrect.", 2: "Saltwater ocean is incorrect.", 3: "Metropolitan bank is incorrect." }
  },
  {
    id: "QBING_E53",
    topic: "REPORT TEXT",
    passage: "Mammals are warm-blooded vertebrate animals characterized by the presence of mammary glands, hair, and three middle ear bones. Found across virtually every terrestrial and aquatic biome on Earth—from arctic tundra and tropical rainforests to deep ocean trenches—mammals exhibit remarkable diversity in body size, locomotion, and ecological adaptation.\n\nUnlike reptiles or amphibians, mammals regulate their internal body temperature metabolically, enabling them to remain active in cold climates and nocturnal environments. Female mammals nourish their newborn offspring with nutrient-rich milk secreted from specialized mammary glands, fostering extended periods of parental care and complex social learning.\n\nIn addition, mammals possess a four-chambered heart that efficiently separates oxygenated and deoxygenated blood, as well as a neocortex region in the brain responsible for advanced sensory perception, memory, and problem-solving.",
    q: "What linguistic feature distinguishes a scientific report text from a narrative text?",
    opts: [
      "The use of objective general classifications and timeless present tense",
      "The use of subjective first-person character dialogue and suspenseful plots",
      "The use of imperative commands directing personal physical actions",
      "The use of past continuous tense to recount personal vacation days"
    ],
    ans: 0,
    whyRight: "Scientific reports use general classifications and timeless present tense to state biological facts.",
    wrongDiag: { 1: "First-person dialogue belongs to narratives.", 2: "Imperative commands belong to procedures.", 3: "Personal vacation details belong to recounts." }
  },
  {
    id: "QBING_E54",
    topic: "REPORT TEXT",
    passage: "Mammals are warm-blooded vertebrate animals characterized by the presence of mammary glands, hair, and three middle ear bones. Found across virtually every terrestrial and aquatic biome on Earth—from arctic tundra and tropical rainforests to deep ocean trenches—mammals exhibit remarkable diversity in body size, locomotion, and ecological adaptation.\n\nUnlike reptiles or amphibians, mammals regulate their internal body temperature metabolically, enabling them to remain active in cold climates and nocturnal environments. Female mammals nourish their newborn offspring with nutrient-rich milk secreted from specialized mammary glands, fostering extended periods of parental care and complex social learning.\n\nIn addition, mammals possess a four-chambered heart that efficiently separates oxygenated and deoxygenated blood, as well as a neocortex region in the brain responsible for advanced sensory perception, memory, and problem-solving.",
    q: "According to the passage, which anatomical feature is characteristic of mammals?",
    opts: [
      "Mammary glands, hair, and three middle ear bones",
      "Feathers, beak, and lightweight hollow bones",
      "Scales, gills, and cold-blooded metabolic systems",
      "Exoskeletons made of chitin and jointed appendages"
    ],
    ans: 0,
    whyRight: "The text explicitly lists mammary glands, hair, and three middle ear bones as mammalian characteristics.",
    wrongDiag: { 1: "Feathers and beaks belong to birds.", 2: "Gills and scales belong to fish/reptiles.", 3: "Chitin exoskeletons belong to arthropods." }
  },
  {
    id: "QBING_E55",
    topic: "ANALYTICAL EXPOSITION",
    passage: "In an increasingly digitized society, some municipal officials have questioned the value of funding brick-and-mortar library branches, assuming that smartphones and home internet connections have rendered physical libraries obsolete. However, this assumption overlooks persistent socioeconomic divides across urban and rural neighborhoods.\n\nPublic libraries remain essential community hubs because they provide free access to technology, educational resources, and safe study spaces for underprivileged youths. Many low-income students rely on library computers, high-speed Wi-Fi, and reference collections to complete school assignments and apply for university scholarships.\n\nBeyond digital access, libraries host free literacy workshops, job-search clinics, and community reading programs that strengthen social cohesion across generations. Cutting library budgets would therefore widen educational inequality rather than modernize public services.",
    q: "What is the structural role of the arguments presented in an analytical exposition?",
    opts: [
      "To support the author's thesis statement with logical reasons and evidence",
      "To entertain the audience with imaginative fairy tales and legends",
      "To list sequential instructions for baking a pastry product",
      "To describe the physical color and dimensions of a library building"
    ],
    ans: 0,
    whyRight: "Arguments in an analytical exposition provide logical backing to support the thesis.",
    wrongDiag: { 1: "Fairy tales belong to narratives.", 2: "Baking instructions belong to procedures.", 3: "Physical descriptions belong to descriptive texts." }
  },
  {
    id: "QBING_E56",
    topic: "ANALYTICAL EXPOSITION",
    passage: "In an increasingly digitized society, some municipal officials have questioned the value of funding brick-and-mortar library branches, assuming that smartphones and home internet connections have rendered physical libraries obsolete. However, this assumption overlooks persistent socioeconomic divides across urban and rural neighborhoods.\n\nPublic libraries remain essential community hubs because they provide free access to technology, educational resources, and safe study spaces for underprivileged youths. Many low-income students rely on library computers, high-speed Wi-Fi, and reference collections to complete school assignments and apply for university scholarships.\n\nBeyond digital access, libraries host free literacy workshops, job-search clinics, and community reading programs that strengthen social cohesion across generations. Cutting library budgets would therefore widen educational inequality rather than modernize public services.",
    q: "Why does the author argue that public libraries are essential?",
    opts: [
      "They provide free access to technology, resources, and study spaces",
      "They generate massive corporate profits for municipal investors",
      "They serve as high-speed distribution centers for commercial freight",
      "They host professional athletic tournaments every weekend"
    ],
    ans: 0,
    whyRight: "The text states they provide free access to technology, educational resources, and study spaces.",
    wrongDiag: { 1: "Corporate profits are not mentioned.", 2: "Freight distribution is incorrect.", 3: "Athletic tournaments are incorrect." }
  },
  {
    id: "QBING_E57",
    topic: "HORTATORY EXPOSITION",
    passage: "Municipal landfills across rapidly growing urban centers are nearing maximum capacity, releasing potent methane emissions and leaching toxic runoff into surrounding soil and waterways. Relying solely on centralized municipal waste collection has proven insufficient to curb escalating household trash volumes.\n\nTo build a cleaner, circular local economy, communities ought to establish local recycling cooperatives to minimize landfill waste and promote sustainable resource management practices. Neighborhood-run cooperatives can sort plastics, metals, paper, and organic compostables efficiently at the source while generating fair income for local waste-sorting workers.\n\nResident associations and local leaders should therefore organize neighborhood collection drop-off points, partner with certified recycling processors, and educate households on daily waste separation.",
    q: "Which linguistic element signals the recommendation phase of a hortatory exposition?",
    opts: [
      "Modal verbs or phrases indicating recommendation ('ought to', 'should', 'it is recommended')",
      "Past tense narration markers ('once upon a time', 'yesterday')",
      "Imperative cooking verbs ('stir', 'chop', 'bake')",
      "First-person pronouns recalling personal childhood memories"
    ],
    ans: 0,
    whyRight: "Hortatory expositions use recommendation markers like 'ought to' or 'should' to urge action.",
    wrongDiag: { 1: "Past markers belong to narratives/recounts.", 2: "Cooking verbs belong to procedures.", 3: "Childhood memories belong to personal recounts." }
  },
  {
    id: "QBING_E58",
    topic: "HORTATORY EXPOSITION",
    passage: "Municipal landfills across rapidly growing urban centers are nearing maximum capacity, releasing potent methane emissions and leaching toxic runoff into surrounding soil and waterways. Relying solely on centralized municipal waste collection has proven insufficient to curb escalating household trash volumes.\n\nTo build a cleaner, circular local economy, communities ought to establish local recycling cooperatives to minimize landfill waste and promote sustainable resource management practices. Neighborhood-run cooperatives can sort plastics, metals, paper, and organic compostables efficiently at the source while generating fair income for local waste-sorting workers.\n\nResident associations and local leaders should therefore organize neighborhood collection drop-off points, partner with certified recycling processors, and educate households on daily waste separation.",
    q: "What action is recommended in the passage?",
    opts: [
      "Establishing local recycling cooperatives",
      "Building larger industrial incinerators in city centers",
      "Importing plastic waste from neighboring countries",
      "Abolishing all environmental protection laws"
    ],
    ans: 0,
    whyRight: "The text recommends establishing local recycling cooperatives to minimize waste.",
    wrongDiag: { 1: "Incinerators contradict minimizing sustainable waste.", 2: "Importing plastic contradicts resource management.", 3: "Abolishing laws contradicts sustainability." }
  },
  {
    id: "QBING_E59",
    topic: "PROCEDURAL TEXT",
    passage: "LABORATORY CENTRIFUGE STANDARD OPERATING PROCEDURE\n\nHigh-speed laboratory centrifuges separate liquid suspensions of varying densities by spinning sample tubes at thousands of revolutions per minute. Improper loading can cause severe mechanical vibration or rotor failure.\n\nOperating Steps:\n1. Inspect the rotor chamber and sample tubes for cracks or chemical residue before powering on the unit.\n2. To operate the laboratory centrifuge safely, first balance opposing sample tubes by weight using an analytical scale so that tubes placed directly opposite each other have identical mass.\n3. Next, secure the lid latch tightly until the electronic lock indicator illuminates, and select the desired rotational speed (RPM) and run duration on the digital control panel before pressing Start.",
    q: "What grammatical feature is most prominent in procedural instructions?",
    opts: [
      "Imperative verbs (base verbs starting sentences like 'balance', 'secure')",
      "Past perfect tense verbs indicating completed history",
      "First-person pronouns expressing emotional introspection",
      "Interrogative question marks asking for personal opinions"
    ],
    ans: 0,
    whyRight: "Procedural texts give direct instructions using imperative verbs.",
    wrongDiag: { 1: "Past perfect belongs to advanced narrative timelines.", 2: "Emotional introspection belongs to personal reflections.", 3: "Interrogatives ask questions rather than instruct." }
  },
  {
    id: "QBING_E60",
    topic: "PROCEDURAL TEXT",
    passage: "LABORATORY CENTRIFUGE STANDARD OPERATING PROCEDURE\n\nHigh-speed laboratory centrifuges separate liquid suspensions of varying densities by spinning sample tubes at thousands of revolutions per minute. Improper loading can cause severe mechanical vibration or rotor failure.\n\nOperating Steps:\n1. Inspect the rotor chamber and sample tubes for cracks or chemical residue before powering on the unit.\n2. To operate the laboratory centrifuge safely, first balance opposing sample tubes by weight using an analytical scale so that tubes placed directly opposite each other have identical mass.\n3. Next, secure the lid latch tightly until the electronic lock indicator illuminates, and select the desired rotational speed (RPM) and run duration on the digital control panel before pressing Start.",
    q: "What must be done first before running the centrifuge?",
    opts: [
      "Balance opposing sample tubes by weight",
      "Unplug the machine from the electrical socket",
      "Clean the outer glass casing with detergent",
      "Remove the rotor completely from the device"
    ],
    ans: 0,
    whyRight: "The text specifies to first balance opposing sample tubes by weight.",
    wrongDiag: { 1: "Unplugging contradicts operating it.", 2: "Cleaning casing is not the first operational step mentioned.", 3: "Removing the rotor prevents operation." }
  },
  {
    id: "QBING_E61",
    topic: "RECOUNT TEXT",
    passage: "Last weekend, our high school astronomy club set up telescopes at Mount Bromo in East Java to capture clear photographs of the annual Perseid meteor shower. We chose the high-altitude volcanic caldera because its dry mountain air and distance from major city streetlights offered exceptionally dark, unpolluted skies.\n\nWe arrived at the viewpoint ridge at 9:00 PM, assembled three Newtonian reflector telescopes alongside wide-angle DSLR cameras on tracking mounts, and calibrated our star charts while waiting for the moon to set. Between midnight and 3:00 AM, the sky came alive with dozens of bright meteors streaking across the constellation Perseus, allowing our team to capture several long-exposure frames.\n\nAt dawn, we watched the sunrise illuminate the misty Tengger caldera before packing our optical gear and returning home with valuable observational data for our school science exhibition.",
    q: "What is the primary structural difference between a recount text and a procedure text?",
    opts: [
      "A recount retells past events sequentially, whereas a procedure instructs how to do something",
      "A recount argues a political thesis, whereas a procedure tells a fictional story",
      "A recount describes biological classifications, whereas a procedure reviews a movie",
      "A recount lists dictionary definitions, whereas a procedure reports breaking news"
    ],
    ans: 0,
    whyRight: "Recounts focus on past experiences/events sequentially, while procedures give step-by-step instructions.",
    wrongDiag: { 1: "Political arguments belong to exposition.", 2: "Biological classifications belong to reports.", 3: "Dictionary definitions are reference materials." }
  },
  {
    id: "QBING_E62",
    topic: "RECOUNT TEXT",
    passage: "Last weekend, our high school astronomy club set up telescopes at Mount Bromo in East Java to capture clear photographs of the annual Perseid meteor shower. We chose the high-altitude volcanic caldera because its dry mountain air and distance from major city streetlights offered exceptionally dark, unpolluted skies.\n\nWe arrived at the viewpoint ridge at 9:00 PM, assembled three Newtonian reflector telescopes alongside wide-angle DSLR cameras on tracking mounts, and calibrated our star charts while waiting for the moon to set. Between midnight and 3:00 AM, the sky came alive with dozens of bright meteors streaking across the constellation Perseus, allowing our team to capture several long-exposure frames.\n\nAt dawn, we watched the sunrise illuminate the misty Tengger caldera before packing our optical gear and returning home with valuable observational data for our school science exhibition.",
    q: "Where did the astronomy club set up their telescopes?",
    opts: [
      "At Mount Bromo",
      "Inside a downtown science laboratory",
      "On the deck of a cruise ship",
      "At a coastal fishing harbor"
    ],
    ans: 0,
    whyRight: "The passage states they set up telescopes at Mount Bromo.",
    wrongDiag: { 1: "Science laboratory is incorrect.", 2: "Cruise ship is incorrect.", 3: "Fishing harbor is incorrect." }
  },
  {
    id: "QBING_E63",
    topic: "DESCRIPTIVE TEXT",
    passage: "The traditional Balinese gamelan is a musical ensemble composed predominantly of percussive instruments such as bronze metallophones, gongs, and drums. Deeply intertwined with Balinese religious ceremonies, temple festivals, and classical dance performances, the ensemble produces shimmering, interlocking rhythms known as kotekan.\n\nUnlike Western orchestras that rely on standardized tuning across instruments, Balinese gamelan instruments are deliberately crafted and tuned in pairs—one slightly higher in pitch than the other. When struck simultaneously, the slight frequency difference creates a distinctive acoustic shimmer or 'ombak' (wave) effect that gives the music its vibrant, living resonance.\n\nA full ensemble typically features gangsa metallophones, deep hanging gong ageng, rhythmic kendang drums played with the hands, and delicate bamboo flutes or bowed rebab fiddles that weave melodic lines through the percussive texture.",
    q: "What is the primary focus of descriptive text?",
    opts: [
      "To describe a particular person, place, or thing in vivid detail",
      "To provide a step-by-step manual for assembling furniture",
      "To persuade readers to vote in a national election",
      "To narrate an imaginative myth with magical creatures"
    ],
    ans: 0,
    whyRight: "Descriptive texts focus on portraying specific subjects in vivid detail.",
    wrongDiag: { 1: "Manuals belong to procedures.", 2: "Persuasion belongs to exposition.", 3: "Imaginative myths belong to narratives." }
  },
  {
    id: "QBING_E64",
    topic: "DESCRIPTIVE TEXT",
    passage: "The traditional Balinese gamelan is a musical ensemble composed predominantly of percussive instruments such as bronze metallophones, gongs, and drums. Deeply intertwined with Balinese religious ceremonies, temple festivals, and classical dance performances, the ensemble produces shimmering, interlocking rhythms known as kotekan.\n\nUnlike Western orchestras that rely on standardized tuning across instruments, Balinese gamelan instruments are deliberately crafted and tuned in pairs—one slightly higher in pitch than the other. When struck simultaneously, the slight frequency difference creates a distinctive acoustic shimmer or 'ombak' (wave) effect that gives the music its vibrant, living resonance.\n\nA full ensemble typically features gangsa metallophones, deep hanging gong ageng, rhythmic kendang drums played with the hands, and delicate bamboo flutes or bowed rebab fiddles that weave melodic lines through the percussive texture.",
    q: "What instruments make up the Balinese gamelan according to the text?",
    opts: [
      "Bronze metallophones, gongs, and drums",
      "Violins, cellos, and orchestral double basses",
      "Electric guitars, synthesizers, and drum kits",
      "Flutes, clarinets, and brass trumpets"
    ],
    ans: 0,
    whyRight: "The text specifies bronze metallophones, gongs, and drums.",
    wrongDiag: { 1: "Strings belong to classical Western orchestras.", 2: "Electric instruments belong to modern rock bands.", 3: "Woodwinds and brass belong to wind bands." }
  },
  {
    id: "QBING_E65",
    topic: "NEWS ITEM TEXT",
    passage: "METROPOLITAN TRANSPORTATION BULLETIN — October 18, 2026\n\nCity officials announced plans to expand bike lanes across downtown corridors starting early next month to ease traffic congestion and reduce commuter carbon emissions. Under the first phase of the Municipal Mobility Upgrade, twenty-four kilometers of protected, curb-separated cycling lanes will be constructed along major commercial avenues connecting central transit hubs.\n\nTransport Department spokesperson Maya Lestari explained that morning rush-hour speeds in the central business district have dropped by eighteen percent over the past two years due to single-occupancy car trips. Surveys conducted by the agency indicated that nearly forty percent of short-distance commuters would switch to bicycles if safe, continuous lanes were available.\n\nConstruction crews will install solar-powered lane reflectors, dedicated bicycle traffic signals, and secure parking racks outside major subway and bus stations ahead of the December launch.",
    q: "What is the main function of the 'newsworthy event' section in a news item text structure?",
    opts: [
      "To summarize the core event or headline development at the beginning of the report",
      "To provide a fictional epilogue about unrelated future events",
      "To instruct citizens on how to repair bicycle tires at home",
      "To critique theatrical movie performances critically"
    ],
    ans: 0,
    whyRight: "The newsworthy event section summarizes the main headline/event at the outset.",
    wrongDiag: { 1: "Fictional epilogues belong to literature.", 2: "Repair instructions belong to procedures.", 3: "Movie critiques belong to reviews." }
  },
  {
    id: "QBING_E66",
    topic: "NEWS ITEM TEXT",
    passage: "METROPOLITAN TRANSPORTATION BULLETIN — October 18, 2026\n\nCity officials announced plans to expand bike lanes across downtown corridors starting early next month to ease traffic congestion and reduce commuter carbon emissions. Under the first phase of the Municipal Mobility Upgrade, twenty-four kilometers of protected, curb-separated cycling lanes will be constructed along major commercial avenues connecting central transit hubs.\n\nTransport Department spokesperson Maya Lestari explained that morning rush-hour speeds in the central business district have dropped by eighteen percent over the past two years due to single-occupancy car trips. Surveys conducted by the agency indicated that nearly forty percent of short-distance commuters would switch to bicycles if safe, continuous lanes were available.\n\nConstruction crews will install solar-powered lane reflectors, dedicated bicycle traffic signals, and secure parking racks outside major subway and bus stations ahead of the December launch.",
    q: "Why are city officials planning to expand bike lanes?",
    opts: [
      "To ease traffic congestion",
      "To host international motorcycle races",
      "To collect higher parking fees from motorists",
      "To pave over public parks for parking lots"
    ],
    ans: 0,
    whyRight: "The text explicitly states the expansion is to ease traffic congestion.",
    wrongDiag: { 1: "Motorcycle races are not mentioned.", 2: "Parking fees are not mentioned.", 3: "Paving parks contradicts bike lane expansion." }
  },
  {
    id: "QBING_E67",
    topic: "CAPTION TEXT",
    passage: "Local artisans weaving traditional songket fabric using wooden looms in weaving villages of West Sumatra, on October 12, 2026. Intricate geometric motifs are hand-woven using gold and silver metallic threads passed painstakingly through dyed silk warp yarns—a centuries-old textile heritage passed down across generations of Minangkabau craftswomen. [R. Santoso / Tempo]",
    q: "What information should a well-written photo caption ideally convey?",
    opts: [
      "Who, what, where, and necessary photo attribution without guessing",
      "An entirely fictional story about dragons and wizards",
      "Complex mathematical equations unrelated to the image",
      "Personal recipes for traditional snacks"
    ],
    ans: 0,
    whyRight: "Good photo captions concisely provide who, what, where, and credit.",
    wrongDiag: { 1: "Fictional stories belong to fantasy narratives.", 2: "Mathematical equations belong to math text.", 3: "Food recipes belong to cookbooks." }
  },
  {
    id: "QBING_E68",
    topic: "CAPTION TEXT",
    passage: "Local artisans weaving traditional songket fabric using wooden looms in weaving villages of West Sumatra, on October 12, 2026. Intricate geometric motifs are hand-woven using gold and silver metallic threads passed painstakingly through dyed silk warp yarns—a centuries-old textile heritage passed down across generations of Minangkabau craftswomen. [R. Santoso / Tempo]",
    q: "Where are the artisans weaving songket fabric?",
    opts: [
      "In weaving villages of West Sumatra",
      "Inside a modern automated textile factory in Jakarta",
      "At an exhibition center in London, England",
      "On a sandy beach in Bali"
    ],
    ans: 0,
    whyRight: "The caption states they are in weaving villages of West Sumatra.",
    wrongDiag: { 1: "Automated factory is incorrect.", 2: "London is incorrect.", 3: "Bali is incorrect." }
  },
  {
    id: "QBING_E69",
    topic: "OFFERING HELP SERVICES",
    passage: "Context: During the quarterly inventory reorganization in the main office, you notice your colleague struggling to lift a heavy stack of archive boxes onto the top shelf of a tall metal cabinet.\n\nColleague: (Wiping forehead while balancing the leaning cartons) \"Careful... these tax binders from 2023 are much heavier than they look.\"\nYou: (Stepping forward beside the cabinet) \"Let me give you a hand with those boxes before they slip.\"\nColleague: \"Oh, thanks a lot! If you could hold the bottom carton steady while I slide the top one in, that would save my back.\"",
    q: "What communicative function does the expression 'Let me give you a hand' serve?",
    opts: [
      "Offering assistance or help to someone in need",
      "Refusing an invitation to a formal dinner party",
      "Asking for directions to the nearest railway station",
      "Complaining about cold weather conditions"
    ],
    ans: 0,
    whyRight: "'Let me give you a hand' is a common polite idiom for offering help.",
    wrongDiag: { 1: "It is not a refusal.", 2: "It does not ask for directions.", 3: "It is not a complaint about weather." }
  },
  {
    id: "QBING_E70",
    topic: "VOCABULARY SYNONYM ANTONYM",
    passage: "Developing a viable solid-state battery capable of operating safely at sub-zero temperatures required years of painstaking trial and error in the materials engineering laboratory. Early prototypes repeatedly suffered from lithium dendrite formation and sudden voltage drops, prompting several skeptical funders to question whether the project could ever succeed. Despite facing numerous obstacles, the determined scientist persevered until she achieved a breakthrough in her research, publishing a peer-reviewed design that tripled energy storage stability.",
    q: "Which word is the closest synonym for 'persevered' as used in the passage?",
    opts: [
      "Continued steadfastly despite difficulty",
      "Gave up immediately upon encountering failure",
      "Ignored all professional laboratory guidelines",
      "Delegated all tasks to junior assistants"
    ],
    ans: 0,
    whyRight: "To persevere means to continue steadfastly despite obstacles or difficulty.",
    wrongDiag: { 1: "Giving up is the exact opposite of persevering.", 2: "Ignoring guidelines is reckless, not persevering.", 3: "Delegating is sharing work, not perseverance." }
  },
  {
    id: "QBING_M01",
    topic: "ANALYTICAL EXPOSITION",
    passage: "As climate change intensifies the frequency of hurricanes, heatwaves, and severe storms, aging municipal electrical grids face unprecedented operational strain. Modernizing urban energy infrastructure requires rethinking how electricity is generated and distributed.\n\nThe transition toward decentralized renewable microgrids enhances urban energy resilience. Unlike centralized power plants vulnerable to single-point failures during severe weather events, localized solar and battery networks isolate disruptions and maintain critical municipal operations such as hospitals, water treatment facilities, and emergency shelters.\n\nEven when transmission lines outside a city are damaged by fallen trees or flooding, neighborhood microgrids can seamlessly disconnect from the main grid—a capability known as 'islanding'—to keep essential services running without interruption.",
    q: "How does the author establish the superiority of decentralized microgrids over centralized power plants?",
    opts: [
      "By contrasting their ability to isolate disruptions against centralized vulnerability to single-point failures",
      "By arguing that centralized power plants produce cleaner energy at lower operational costs",
      "By claiming that weather events no longer affect modern electrical transmission lines",
      "By suggesting that municipal operations do not require continuous electrical power"
    ],
    ans: 0,
    whyRight: "The text contrasts localized networks isolating disruptions with centralized plants failing at single points.",
    wrongDiag: { 1: "The text states microgrids are superior, not centralized plants.", 2: "Severe weather is explicitly cited as a vulnerability.", 3: "Critical operations require continuous power." }
  },
  {
    id: "QBING_M02",
    topic: "ANALYTICAL EXPOSITION",
    passage: "As climate change intensifies the frequency of hurricanes, heatwaves, and severe storms, aging municipal electrical grids face unprecedented operational strain. Modernizing urban energy infrastructure requires rethinking how electricity is generated and distributed.\n\nThe transition toward decentralized renewable microgrids enhances urban energy resilience. Unlike centralized power plants vulnerable to single-point failures during severe weather events, localized solar and battery networks isolate disruptions and maintain critical municipal operations such as hospitals, water treatment facilities, and emergency shelters.\n\nEven when transmission lines outside a city are damaged by fallen trees or flooding, neighborhood microgrids can seamlessly disconnect from the main grid—a capability known as 'islanding'—to keep essential services running without interruption.",
    q: "What can be inferred about centralized power plants from the passage?",
    opts: [
      "A single failure in the system can lead to widespread power outages during storms",
      "They rely exclusively on localized solar panels and residential battery storage",
      "They are completely immune to damage caused by extreme meteorological conditions",
      "They are primarily designed to isolate grid disruptions automatically"
    ],
    ans: 0,
    whyRight: "Being 'vulnerable to single-point failures during severe weather events' implies widespread outages when one point fails.",
    wrongDiag: { 1: "Solar and battery networks describe microgrids, not centralized plants.", 2: "The text says they are vulnerable, not immune.", 3: "Isolating disruptions is a trait of microgrids." }
  },
  {
    id: "QBING_M03",
    topic: "HORTATORY EXPOSITION",
    passage: "Rapid commercial development across metropolitan suburbs has replaced vast stretches of natural soil and grassland with impenetrable concrete plazas and sprawling parking lots. Every heavy rainstorm now triggers costly infrastructure damage in downstream residential districts.\n\nTo mitigate this escalating hazard, urban planning authorities ought to mandate permeable pavement materials for all new commercial parking lots. Impervious asphalt accelerates stormwater runoff, overwhelming municipal drainage systems and exacerbating flash flooding in low-lying neighborhoods.\n\nBy requiring porous concrete, interlocking permeable pavers, or porous asphalt that allows rainwater to filter directly into underlying gravel reservoirs and groundwater aquifers, city councils can dramatically reduce peak flood surges while replenishing urban water tables.",
    q: "What causal chain does the author use to justify the policy recommendation?",
    opts: [
      "Impervious asphalt increases runoff, which overwhelms drains and worsens flash floods",
      "Permeable pavement increases runoff, which prevents groundwater replenishment",
      "Commercial parking lots reduce urban heat islands and eliminate flooding",
      "Municipal drainage systems cause asphalt to crack during heavy rainfall"
    ],
    ans: 0,
    whyRight: "The second sentence details the exact chain: impervious asphalt -> accelerated runoff -> overwhelmed drains -> flash flooding.",
    wrongDiag: { 1: "Permeable pavement reduces runoff, not increases it.", 2: "Asphalt worsens flooding rather than eliminating it.", 3: "Asphalt causes runoff; drains do not crack asphalt." }
  },
  {
    id: "QBING_M04",
    topic: "HORTATORY EXPOSITION",
    passage: "Rapid commercial development across metropolitan suburbs has replaced vast stretches of natural soil and grassland with impenetrable concrete plazas and sprawling parking lots. Every heavy rainstorm now triggers costly infrastructure damage in downstream residential districts.\n\nTo mitigate this escalating hazard, urban planning authorities ought to mandate permeable pavement materials for all new commercial parking lots. Impervious asphalt accelerates stormwater runoff, overwhelming municipal drainage systems and exacerbating flash flooding in low-lying neighborhoods.\n\nBy requiring porous concrete, interlocking permeable pavers, or porous asphalt that allows rainwater to filter directly into underlying gravel reservoirs and groundwater aquifers, city councils can dramatically reduce peak flood surges while replenishing urban water tables.",
    q: "Which phrase in the passage explicitly signals the author's hortatory call to action?",
    opts: [
      "ought to mandate",
      "accelerates stormwater runoff",
      "overwhelming municipal drainage",
      "in low-lying neighborhoods"
    ],
    ans: 0,
    whyRight: "'Ought to mandate' is a deontic modal construction expressing a strong recommendation for action.",
    wrongDiag: { 1: "This describes a physical consequence.", 2: "This describes a system impact.", 3: "This is a prepositional phrase of location." }
  },
  {
    id: "QBING_M05",
    topic: "DISCUSSION TEXT",
    passage: "As automation and artificial intelligence reshape global labor markets, economists and policymakers are actively debating whether governments should introduce a universal basic income (UBI)—a regular, unconditional cash payment granted to every adult citizen regardless of employment status.\n\nAdvocates of universal basic income contend that guaranteed stipends alleviate poverty and empower workers to pursue higher education or entrepreneurship without fearing immediate financial destitution. They argue that economic security improves public health, reduces administrative bureaucracy, and cushions households against technological job displacement.\n\nConversely, skeptics warn that substantial fiscal outlays could trigger inflationary pressures and disincentivize labor force participation, potentially straining national budgets and creating labor shortages in essential service sectors. Ultimately, pilot programs continue to test how societies can balance social protection with sustainable fiscal policy.",
    q: "How is the discussion structured in this excerpt?",
    opts: [
      "It presents potential socio-economic benefits followed by macroeconomic risks from opposing viewpoints",
      "It provides a chronological history of welfare programs from the nineteenth century",
      "It offers step-by-step instructions on how citizens can apply for government grants",
      "It dismisses all economic concerns as irrelevant to modern monetary policy"
    ],
    ans: 0,
    whyRight: "The passage balances arguments from advocates (benefits) and skeptics (risks) using 'Conversely'.",
    wrongDiag: { 1: "No historical timeline is provided.", 2: "No application instructions are given.", 3: "Economic risks are explicitly presented, not dismissed." }
  },
  {
    id: "QBING_M06",
    topic: "DISCUSSION TEXT",
    passage: "As automation and artificial intelligence reshape global labor markets, economists and policymakers are actively debating whether governments should introduce a universal basic income (UBI)—a regular, unconditional cash payment granted to every adult citizen regardless of employment status.\n\nAdvocates of universal basic income contend that guaranteed stipends alleviate poverty and empower workers to pursue higher education or entrepreneurship without fearing immediate financial destitution. They argue that economic security improves public health, reduces administrative bureaucracy, and cushions households against technological job displacement.\n\nConversely, skeptics warn that substantial fiscal outlays could trigger inflationary pressures and disincentivize labor force participation, potentially straining national budgets and creating labor shortages in essential service sectors. Ultimately, pilot programs continue to test how societies can balance social protection with sustainable fiscal policy.",
    q: "According to skeptics mentioned in the passage, what are the two primary risks of universal basic income?",
    opts: [
      "Inflationary pressures and reduced participation in the labor force",
      "Decreased enrollment in universities and lower rates of entrepreneurship",
      "Immediate deflation and an oversupply of skilled industrial workers",
      "Elimination of government tax revenues and collapse of banking sectors"
    ],
    ans: 0,
    whyRight: "Skeptics explicitly warn that it 'could trigger inflationary pressures and disincentivize labor force participation'.",
    wrongDiag: { 1: "Education and entrepreneurship are cited as benefits by advocates.", 2: "Deflation is the opposite of inflationary pressures.", 3: "Banking collapse is not mentioned." }
  },
  {
    id: "QBING_M07",
    topic: "EXPLANATION TEXT",
    passage: "Over the past two centuries, the world's oceans have absorbed roughly thirty percent of the excess carbon dioxide emitted by human industrial activities, acting as a vital buffer against atmospheric warming. However, this massive chemical uptake is steadily altering marine water chemistry.\n\nOcean acidification occurs when excess atmospheric carbon dioxide dissolves into seawater, reacting with water molecules to form carbonic acid. This weak acid subsequently dissociates into hydrogen ions and bicarbonate ions, increasing seawater acidity and lowering its pH level.\n\nThis chemical shift reduces carbonate ion availability, impeding the ability of marine calcifiers such as corals and mollusks to build their calcium carbonate shells and skeletons, which threatens the structural foundation of entire marine ecosystems.",
    q: "Why does ocean acidification negatively affect corals and mollusks?",
    opts: [
      "It reduces the availability of carbonate ions needed to construct their shells",
      "It raises ocean temperatures above the boiling point of seawater",
      "It eliminates dissolved oxygen completely from deep oceanic trenches",
      "It increases the salinity of coastal waters to toxic levels"
    ],
    ans: 0,
    whyRight: "The passage explains that carbonic acid 'reduces carbonate ion availability, impeding... [them] to build their calcium carbonate shells'.",
    wrongDiag: { 1: "Boiling temperatures are not mentioned.", 2: "Oxygen depletion is not the mechanism described.", 3: "Salinity changes are not mentioned." }
  },
  {
    id: "QBING_M08",
    topic: "EXPLANATION TEXT",
    passage: "Over the past two centuries, the world's oceans have absorbed roughly thirty percent of the excess carbon dioxide emitted by human industrial activities, acting as a vital buffer against atmospheric warming. However, this massive chemical uptake is steadily altering marine water chemistry.\n\nOcean acidification occurs when excess atmospheric carbon dioxide dissolves into seawater, reacting with water molecules to form carbonic acid. This weak acid subsequently dissociates into hydrogen ions and bicarbonate ions, increasing seawater acidity and lowering its pH level.\n\nThis chemical shift reduces carbonate ion availability, impeding the ability of marine calcifiers such as corals and mollusks to build their calcium carbonate shells and skeletons, which threatens the structural foundation of entire marine ecosystems.",
    q: "What compound is formed immediately when atmospheric carbon dioxide reacts with seawater?",
    opts: [
      "Carbonic acid",
      "Calcium carbonate",
      "Sodium chloride",
      "Sulfuric acid"
    ],
    ans: 0,
    whyRight: "The text states carbon dioxide reacts with water molecules 'to form carbonic acid'.",
    wrongDiag: { 1: "Calcium carbonate is the material used in shells.", 2: "Sodium chloride is table salt.", 3: "Sulfuric acid is not mentioned." }
  },
  {
    id: "QBING_M09",
    topic: "NARRATIVE TEXT",
    passage: "Rain lashed furiously against the tall leaded-glass windows of Blackwood Manor as thunder rolled across the darkened estate. Inside the library, Julian knelt beside the open wall safe, his pulse hammering as he stared at the empty velvet shelf where the diplomatic cipher had rested only an hour before.\n\nAs the clock struck midnight, Julian realized the encrypted ledger was missing from the safe. Outside, the rhythmic crunch of footsteps on gravel abruptly ceased beneath the study window, leaving an ominous silence broken only by the steady dripping of rainwater from the stone eaves. Holding his breath, Julian extinguished the desk lamp and edged silently toward the heavy oak door.",
    q: "How does the author build suspense in this narrative excerpt?",
    opts: [
      "By combining the discovery of a missing item with sudden silence outside the window",
      "By describing a cheerful morning breakfast scene with family members",
      "By providing a detailed technical manual on how to crack combination safes",
      "By explaining the historical origins of medieval accounting ledgers"
    ],
    ans: 0,
    whyRight: "The missing ledger and the sudden cessation of footsteps create immediate tension and mystery.",
    wrongDiag: { 1: "The scene is at midnight and ominous, not cheerful.", 2: "No technical manual is given.", 3: "No historical origins are discussed." }
  },
  {
    id: "QBING_M10",
    topic: "NARRATIVE TEXT",
    passage: "Rain lashed furiously against the tall leaded-glass windows of Blackwood Manor as thunder rolled across the darkened estate. Inside the library, Julian knelt beside the open wall safe, his pulse hammering as he stared at the empty velvet shelf where the diplomatic cipher had rested only an hour before.\n\nAs the clock struck midnight, Julian realized the encrypted ledger was missing from the safe. Outside, the rhythmic crunch of footsteps on gravel abruptly ceased beneath the study window, leaving an ominous silence broken only by the steady dripping of rainwater from the stone eaves. Holding his breath, Julian extinguished the desk lamp and edged silently toward the heavy oak door.",
    q: "What can be inferred from the footsteps stopping beneath the study window?",
    opts: [
      "Someone was likely outside the room and may have been involved in taking the ledger",
      "A stray cat was peacefully sleeping on the gravel pathway",
      "Julian had forgotten that he left the ledger on his office desk",
      "The rainstorm outside washed away all sound of the wind"
    ],
    ans: 0,
    whyRight: "Footsteps stopping directly outside the window right when a theft is discovered strongly implies an intruder.",
    wrongDiag: { 1: "A cat does not make rhythmic crunching footsteps on gravel.", 2: "The text says it was missing from the safe.", 3: "No rainstorm is mentioned." }
  },
  {
    id: "QBING_M11",
    topic: "REVIEW TEXT",
    passage: "Set against the turbulent backdrop of nineteenth-century maritime diplomacy, Director Elena Vance's latest historical drama boasts meticulous period costumes and a haunting orchestral score that immediately immerses viewers in the austere atmosphere of a windswept coastal embassy. The opening sequence—a tense, single-take arrival of a foreign envoy aboard a storm-tossed frigate—sets a riveting dramatic standard.\n\nNevertheless, the glacial pacing of the second act squanders the momentum built by its gripping opening sequence, bogging down promising political intrigue in repetitive parlor conversations that fail to advance character motivations. While the lead performances remain committed throughout, tighter editing in the middle hour would have elevated an admirable production into a true masterpiece.",
    q: "What is the reviewer's overall assessment of the film's structure?",
    opts: [
      "Strong production values and opening are undermined by overly slow pacing in the middle",
      "The film maintains relentless, fast-paced excitement from start to finish",
      "Poor costume design ruins an otherwise brilliantly paced screenplay",
      "The orchestral score is too loud and distracts from the rapid dialogue"
    ],
    ans: 0,
    whyRight: "'Glacial pacing of the second act squanders the momentum built by its gripping opening' shows a strong start ruined by a slow middle.",
    wrongDiag: { 1: "The second act is described as having 'glacial pacing', not fast-paced.", 2: "Costumes are praised as 'meticulous'.", 3: "The score is praised as 'haunting'." }
  },
  {
    id: "QBING_M12",
    topic: "REVIEW TEXT",
    passage: "Set against the turbulent backdrop of nineteenth-century maritime diplomacy, Director Elena Vance's latest historical drama boasts meticulous period costumes and a haunting orchestral score that immediately immerses viewers in the austere atmosphere of a windswept coastal embassy. The opening sequence—a tense, single-take arrival of a foreign envoy aboard a storm-tossed frigate—sets a riveting dramatic standard.\n\nNevertheless, the glacial pacing of the second act squanders the momentum built by its gripping opening sequence, bogging down promising political intrigue in repetitive parlor conversations that fail to advance character motivations. While the lead performances remain committed throughout, tighter editing in the middle hour would have elevated an admirable production into a true masterpiece.",
    q: "Which transitional word signals the shift from praise to criticism in the review?",
    opts: [
      "Nevertheless",
      "Meticulous",
      "Haunting",
      "Gripping"
    ],
    ans: 0,
    whyRight: "'Nevertheless' introduces a contrasting point, shifting from positive aspects to the flaw.",
    wrongDiag: { 1: "'Meticulous' is an adjective praising costumes.", 2: "'Haunting' is an adjective praising the score.", 3: "'Gripping' is an adjective praising the opening." }
  },
  {
    id: "QBING_M13",
    topic: "NEWS ITEM TEXT",
    passage: "CORNWALL, UK — A team of maritime and terrestrial archaeologists excavating the ancient coastal settlement of Tintagel Head unearthed a cache of Roman silver coins dating to the second century CE, alongside fragments of Mediterranean amphorae and finely crafted bronze brooches.\n\nThe artifacts were uncovered beneath a collapsed stone foundation during the final week of a summer stratigraphic survey funded by the National Heritage Trust. Radiocarbon dating of charcoal samples found in the same soil layer confirmed continuous mercantile activity at the windswept promontory.\n\nLead researcher Dr. Marcus Thorne noted that the discovery challenges previous assumptions regarding the northernmost extent of imperial trade routes, demonstrating that direct commercial exchanges between Roman merchants and Atlantic coastal communities were far more extensive than historical texts had suggested.",
    q: "Why is this archaeological discovery considered significant by the researchers?",
    opts: [
      "It indicates that Roman trade networks extended further north than previously believed",
      "It proves that silver mining originated in coastal settlements during the second century",
      "It demonstrates that Roman emperors personally resided at the coastal settlement",
      "It confirms that trade routes never reached coastal regions during the empire"
    ],
    ans: 0,
    whyRight: "Dr. Thorne states it 'challenges previous assumptions regarding the northernmost extent of imperial trade routes'.",
    wrongDiag: { 1: "Origins of silver mining are not mentioned.", 2: "Imperial residence is not mentioned.", 3: "The discovery proves trade did reach the coast." }
  },
  {
    id: "QBING_M14",
    topic: "NEWS ITEM TEXT",
    passage: "CORNWALL, UK — A team of maritime and terrestrial archaeologists excavating the ancient coastal settlement of Tintagel Head unearthed a cache of Roman silver coins dating to the second century CE, alongside fragments of Mediterranean amphorae and finely crafted bronze brooches.\n\nThe artifacts were uncovered beneath a collapsed stone foundation during the final week of a summer stratigraphic survey funded by the National Heritage Trust. Radiocarbon dating of charcoal samples found in the same soil layer confirmed continuous mercantile activity at the windswept promontory.\n\nLead researcher Dr. Marcus Thorne noted that the discovery challenges previous assumptions regarding the northernmost extent of imperial trade routes, demonstrating that direct commercial exchanges between Roman merchants and Atlantic coastal communities were far more extensive than historical texts had suggested.",
    q: "What role does Dr. Marcus Thorne's statement play in this news item?",
    opts: [
      "It provides expert commentary explaining the broader historical implication of the event",
      "It serves as a fictional monologue from an ancient Roman merchant",
      "It lists the exact monetary value of the coins in modern currency",
      "It instructs tourists on how to visit the excavation site safely"
    ],
    ans: 0,
    whyRight: "In news items, quotes from lead researchers serve as authoritative sources interpreting the news.",
    wrongDiag: { 1: "It is a factual report, not fiction.", 2: "Modern monetary value is not mentioned.", 3: "No tourist instructions are given." }
  },
  {
    id: "QBING_M15",
    topic: "CONDITIONAL SENTENCES",
    passage: "During Tuesday's parliamentary economic committee hearing, central bank governors debated how to respond to persistent supply-driven price increases without triggering a broader economic contraction. Commercial lending associations warned that aggressive monetary tightening at this delicate stage of post-recession recovery could prove counterproductive. Were the central bank to raise interest rates prematurely, small businesses reliant on short-term credit lines would face severe liquidity constraints, forcing many local enterprises to halt expansion or lay off workers.",
    q: "What grammatical structure is used in the first clause, and what does it convey?",
    opts: [
      "Inverted Conditional Type 2, expressing a hypothetical future scenario and its likely consequence",
      "Conditional Type 3, describing an irreversible mistake made in the past",
      "Zero Conditional, stating an invariable law of physics",
      "Imperative mood, commanding the central bank to raise rates immediately"
    ],
    ans: 0,
    whyRight: "'Were + subject + to-infinitive' is an inverted Type 2 conditional used for formal hypothetical situations.",
    wrongDiag: { 1: "Type 3 uses 'Had + subject + past participle'.", 2: "Zero conditional uses simple present in both clauses.", 3: "It is a conditional statement, not a command." }
  },
  {
    id: "QBING_M16",
    topic: "CONDITIONAL SENTENCES",
    passage: "Last Monday morning, the national e-government portal crashed for nearly nine hours immediately after tax filing opened nationwide, leaving millions of citizens unable to submit mandatory digital forms. Post-incident engineering audits revealed that database connection pools had saturated at thirty percent of projected user volume. Had the software engineers conducted thorough stress testing prior to deployment, the server outage during peak traffic could have been averted.",
    q: "What is the factual reality implied by this conditional sentence?",
    opts: [
      "The engineers did not conduct thorough stress testing, and a server outage occurred",
      "The engineers conducted stress testing, which successfully prevented any outage",
      "The server outage occurred despite thorough stress testing by the engineers",
      "The software has not yet been deployed to handle peak traffic"
    ],
    ans: 0,
    whyRight: "An inverted Type 3 conditional expresses a counterfactual past: the condition was not met, so the negative result happened.",
    wrongDiag: { 1: "The outage was not averted.", 2: "Thorough testing was not conducted.", 3: "Deployment already happened." }
  },
  {
    id: "QBING_M17",
    topic: "PASSIVE VOICE",
    passage: "An internal investigation has been launched at the Ministry of Foreign Affairs after excerpts from classified bilateral trade negotiations appeared in several international newspapers over the weekend. Cybersecurity specialists confirmed that external firewalls had not been breached by outside hackers. Despite stringent security protocols, confidential diplomatic cables are alleged to have been leaked to foreign correspondents by an insider with high-level clearance.",
    q: "Which grammatical construction is demonstrated by 'are alleged to have been leaked'?",
    opts: [
      "Impersonal passive reporting structure with a perfect passive infinitive",
      "Active past continuous tense describing an ongoing press conference",
      "Simple future passive voice predicting upcoming diplomatic meetings",
      "Causative active structure showing officials ordering a leak"
    ],
    ans: 0,
    whyRight: "'Are alleged to have been + past participle' is a passive reporting structure referring to a completed past action.",
    wrongDiag: { 1: "It is passive, not active.", 2: "It refers to a past event, not future.", 3: "It is not causative." }
  },
  {
    id: "QBING_M18",
    topic: "SUBJUNCTIVE MOOD",
    passage: "Prior to granting final institutional approval for the phase-three pharmaceutical trial, the university's independent review board examined all financial sponsorship agreements submitted by the research team. Because one lead scientist had previously consulted for the biotech firm manufacturing the experimental compound, the ethics committee insisted that the principal investigator disclose all potential conflicts of interest before publishing the clinical trial findings.",
    q: "Why is the base verb 'disclose' used instead of 'discloses' after 'the principal investigator'?",
    opts: [
      "The mandative subjunctive mood is triggered by the verb 'insisted'",
      "It is a typographical error omitting the third-person singular '-s'",
      "The sentence is written in the simple past tense with an irregular verb",
      "The principal investigator refers to a plural group of researchers"
    ],
    ans: 0,
    whyRight: "Verbs of demand or insistence ('insisted that') require the mandative subjunctive (bare infinitive) regardless of subject number.",
    wrongDiag: { 1: "It is grammatically intentional, not a typo.", 2: "The past tense of disclose is 'disclosed'.", 3: "'The principal investigator' is singular." }
  },
  {
    id: "QBING_M19",
    topic: "PARTICIPLE CLAUSES",
    passage: "For fourteen months, border representatives from both republics had held dozens of formal bilateral summits, drafted four separate ceasefire proposals, and exchanged countless diplomatic notes without resolving the dispute over shared river water rights. Having exhausted all conventional diplomatic channels, the mediator proposed an unprecedented framework for bilateral arbitration involving an independent panel of international hydrologists and legal scholars.",
    q: "What is the grammatical function and meaning of the opening participial phrase?",
    opts: [
      "A perfect participle clause indicating that exhausting diplomatic channels happened before proposing the framework",
      "A gerund phrase acting as the direct object of the verb 'proposed'",
      "A relative clause modifying the noun 'arbitration' at the end of the sentence",
      "A conditional clause expressing doubt about whether diplomacy was ever attempted"
    ],
    ans: 0,
    whyRight: "'Having + past participle' shows an action completed prior to the main clause action, often implying cause.",
    wrongDiag: { 1: "'An unprecedented framework' is the direct object.", 2: "It modifies 'the mediator', not 'arbitration'.", 3: "It states a completed fact, not doubt." }
  },
  {
    id: "QBING_M20",
    topic: "CONCESSION AND CONTRAST",
    passage: "Over the past decade, atmospheric monitoring stations worldwide have recorded consecutive annual highs in global surface temperatures, accelerating glacial retreat and disrupting agricultural growing seasons. Notwithstanding the compelling empirical evidence presented by climate scientists, several industrial coalitions remain reluctant to endorse binding carbon caps, citing concerns over short-term manufacturing competitiveness.",
    q: "Which word could replace 'Notwithstanding' without altering the meaning of the sentence?",
    opts: [
      "Despite",
      "Because of",
      "Consequently",
      "Furthermore"
    ],
    ans: 0,
    whyRight: "'Notwithstanding' is a formal preposition meaning 'in spite of' or 'despite'.",
    wrongDiag: { 1: "'Because of' indicates cause, not contrast.", 2: "'Consequently' indicates result.", 3: "'Furthermore' adds similar information." }
  },
  {
    id: "QBING_M21",
    topic: "VOCABULARY IN CONTEXT",
    passage: "During the annual general meeting, institutional investors pressed the executive leadership for a clear breakdown of why operating margins had fallen by twelve percent over the past two quarters despite steady revenue growth. Rather than offering transparent accounting figures, the CFO's opaque explanation of the quarterly deficit only served to exacerbate shareholder anxiety rather than reassure the board, prompting a sharp sell-off in afternoon trading.",
    q: "In this context, what does the word 'opaque' mean?",
    opts: [
      "Unclear, obscure, and difficult to understand",
      "Transparent, honest, and thoroughly detailed",
      "Concise, optimistic, and financially reassuring",
      "Humorous, lighthearted, and entertaining"
    ],
    ans: 0,
    whyRight: "An explanation that worsens anxiety rather than reassures is unclear or obscure ('opaque').",
    wrongDiag: { 1: "Transparent is the direct antonym of opaque.", 2: "The text says it failed to reassure.", 3: "Humor is inappropriate in this context." }
  },
  {
    id: "QBING_M22",
    topic: "VOCABULARY IN CONTEXT",
    passage: "When drafting the new municipal zoning and public transit master plan, urban planners recognized that rigid, top-down regulations often fail to address neighborhood-specific mobility challenges. Rather than adopting a dogmatic stance, the committee encouraged iterative revisions to the policy based on ongoing community feedback gathered through public town halls and commuter surveys.",
    q: "Which word is closest in meaning to 'dogmatic' as used in the passage?",
    opts: [
      "Rigidly opinionated and unwilling to consider alternatives",
      "Flexible, open-minded, and receptive to criticism",
      "Hesitant, indecisive, and lacking clear principles",
      "Scientific, experimental, and data-driven"
    ],
    ans: 0,
    whyRight: "'Dogmatic' is contrasted with encouraging 'iterative revisions based on feedback', meaning rigid and inflexible.",
    wrongDiag: { 1: "Flexible is the opposite of dogmatic.", 2: "Dogmatic people are overly certain, not indecisive.", 3: "Data-driven revision is the alternative favored by the committee." }
  },
  {
    id: "QBING_M23",
    topic: "INVERSION FOR EMPHASIS",
    passage: "Millions of spectators gathered along a narrow path stretching across North America, wearing certified solar viewing glasses as the Moon passed directly between the Earth and the Sun, turning midday into eerie twilight and revealing the Sun's shimmering corona. Seldom has an astronomical phenomenon captured the collective imagination of the public as profoundly as the total solar eclipse.",
    q: "Why is the auxiliary verb 'has' placed before the subject 'an astronomical phenomenon'?",
    opts: [
      "Negative or restrictive adverbs like 'Seldom' placed at the beginning of a sentence trigger subject-auxiliary inversion",
      "The sentence is a direct interrogative question seeking information from the reader",
      "It is a conditional clause omitting the conjunction 'if'",
      "The subject is plural and requires inverted word order in formal essays"
    ],
    ans: 0,
    whyRight: "Fronting negative/limiting adverbs ('Seldom', 'Rarely', 'Never') requires question-like inversion for rhetorical emphasis.",
    wrongDiag: { 1: "The sentence ends with a period; it is a declarative statement.", 2: "No conditional meaning is present.", 3: "'An astronomical phenomenon' is singular." }
  },
  {
    id: "QBING_M24",
    topic: "FIGURATIVE LANGUAGE",
    passage: "After months of secret negotiations, regional leaders signed a historic non-aggression and customs pact intended to end decades of sporadic frontier skirmishes. However, within weeks of ratification, agricultural unions staged nationwide protests over lowered import tariffs. The treaty proved to be a double-edged sword: while it secured immediate border peace, it alienated key domestic allies who felt their economic interests were sacrificed.",
    q: "What does the metaphor 'a double-edged sword' signify in this context?",
    opts: [
      "A policy or action that has both favorable benefits and severe negative consequences",
      "An ancient military weapon used during border negotiations",
      "A diplomatic agreement that completely satisfied every political faction",
      "A sudden betrayal that led to immediate armed conflict"
    ],
    ans: 0,
    whyRight: "A 'double-edged sword' refers to something with both positive effects (border peace) and negative effects (alienated allies).",
    wrongDiag: { 1: "It is used metaphorically, not literally.", 2: "Domestic allies were alienated, not satisfied.", 3: "It secured border peace rather than armed conflict." }
  },
  {
    id: "QBING_M25",
    topic: "COHESION AND REFERENCE",
    passage: "Engineers and industrial designers increasingly look toward biological evolution for sustainable solutions to complex structural, aerodynamic, and thermal problems. Biomimicry involves studying nature's time-tested patterns and strategies to solve human design challenges. This approach has yielded innovations ranging from aerodynamic bullet trains inspired by kingfisher beaks to self-cleaning surfaces modeled on lotus leaves.",
    q: "What does the phrase 'This approach' refer to in the second sentence?",
    opts: [
      "Studying nature's patterns and strategies to solve human design challenges (Biomimicry)",
      "Manufacturing high-speed aerodynamic bullet trains",
      "Cultivating lotus plants in artificial laboratory ponds",
      "Eliminating traditional engineering principles entirely"
    ],
    ans: 0,
    whyRight: "'This approach' serves as an anaphoric reference pointing back to the definition of biomimicry in the first sentence.",
    wrongDiag: { 1: "Bullet trains are an example resulting from the approach.", 2: "Lotus leaves are a biological model, not the approach itself.", 3: "Eliminating engineering is not mentioned." }
  },
  {
    id: "QBING_M26",
    topic: "PASSIVE VOICE",
    passage: "Following fifteen years of habitat restoration, predator control, and coordinated aviary management across three national wildlife reserves, conservationists successfully reintroduced the endangered bird species into its native habitat after decades of captive breeding programs. Biologists tracking the released flock via lightweight satellite transmitters reported that several pairs have already established nesting territories.",
    q: "If the sentence 'Conservationists successfully reintroduced the endangered bird species into its native habitat' is changed into the passive voice, how should it begin?",
    opts: [
      "The endangered bird species was successfully reintroduced into its native habitat",
      "Into its native habitat the endangered bird species reintroduced successfully",
      "Conservationists were successfully reintroduced by the endangered bird species",
      "The endangered bird species has successfully reintroduced conservationists"
    ],
    ans: 0,
    whyRight: "In passive voice, the object ('the endangered bird species') becomes the subject, followed by 'was reintroduced'.",
    wrongDiag: { 1: "Word order is grammatically incorrect.", 2: "This changes the meaning incorrectly.", 3: "This makes the subject active-like in meaning incorrectly." }
  },
  {
    id: "QBING_M27",
    topic: "CAUSATIVE VERBS",
    passage: "Ahead of the annual external compliance review by international accounting regulators, senior management needed verified documentation covering all departmental expenditures, procurement contracts, and tax filings from the past thirty-six months. To prepare for the corporate audit, the director had her administrative team compile three years of financial records into an indexed digital archive.",
    q: "What does the causative structure 'had her administrative team compile' imply?",
    opts: [
      "The director arranged or instructed her team to carry out the task",
      "The director personally compiled every financial record by herself",
      "The administrative team forced the director to review the records",
      "The financial records were destroyed accidentally during the audit"
    ],
    ans: 0,
    whyRight: "'Have someone do something' is a causative structure meaning to give someone a task or arrange for them to do it.",
    wrongDiag: { 1: "She had her team do it, she didn't do it personally.", 2: "The director caused the team to do it, not vice versa.", 3: "Destruction is not implied." }
  },
  {
    id: "QBING_M28",
    topic: "GERUNDS AND INFINITIVES",
    passage: "Developing a stable mRNA vaccine candidate against emerging tropical viral strains required overcoming repeated cold-chain degradation failures and strict regulatory hurdles. Despite experiencing initial setbacks, the research group kept pushing forward with their clinical trials, eventually demonstrating ninety-two percent efficacy in phase-three evaluations.",
    q: "Why is the gerund 'pushing' used after the verb 'kept' in this sentence?",
    opts: [
      "Certain verbs like 'keep' are grammatically followed by a gerund to indicate continuous action",
      "It functions as an infinitive clause indicating future intention",
      "It serves as a relative pronoun connecting two independent clauses",
      "It represents a conditional subjunctive state in past tense"
    ],
    ans: 0,
    whyRight: "The verb 'keep' (or 'keep on') is followed by a gerund (-ing form) to express continuation.",
    wrongDiag: { 1: "Gerunds express ongoing action, not future intention like infinitives.", 2: "It is not a relative pronoun.", 3: "It is not a subjunctive mood." }
  },
  {
    id: "QBING_M29",
    topic: "RELATIVE CLAUSES",
    passage: "Housed inside the temperature-controlled vault of the National Library, the colonial maritime collection preserves fragile hand-drawn navigation charts, royal trade charters, and personal correspondence written on rag paper. The historical archive, which contained documents dating back to the seventeenth century, was safeguarded against fire hazards through an automated inert-gas suppression system.",
    q: "What is the function of the non-defining relative clause 'which contained documents dating back to the seventeenth century'?",
    opts: [
      "To provide extra, non-essential background information about the historical archive",
      "To restrict the meaning and identify which specific archive among many is being discussed",
      "To give a direct command to the readers regarding archive safety procedures",
      "To express a hypothetical past condition that failed to happen"
    ],
    ans: 0,
    whyRight: "Non-defining relative clauses set off by commas provide additional, non-restrictive information.",
    wrongDiag: { 1: "Defining clauses restrict meaning, whereas non-defining clauses add extra info.", 2: "It is not a command.", 3: "It is not a conditional clause." }
  },
  {
    id: "QBING_M30",
    topic: "DEGREES OF COMPARISON",
    passage: "Twelve international architectural practices submitted master plans for the city's zero-carbon civic library and botanical conservatory competition. After evaluating structural efficiency, embodied carbon metrics, and public accessibility, the jury announced its unanimous decision. Among all the competing architecture firms, studio Nexus presented the most innovative and sustainable design proposal.",
    q: "Which degree of comparison is illustrated by the phrase 'the most innovative'?",
    opts: [
      "Superlative degree, comparing one entity against all others in a group",
      "Comparative degree, comparing two separate entities directly",
      "Positive degree, describing an absolute quality without comparison",
      "Absolute degree, indicating complete perfection in engineering"
    ],
    ans: 0,
    whyRight: "'The most innovative' is a superlative form indicating the highest degree among a group ('all the competing firms').",
    wrongDiag: { 1: "Comparative compares two items.", 2: "Positive degree uses base forms like 'innovative'.", 3: "Absolute degree is not a standard grammatical term." }
  },
  {
    id: "QBING_M31",
    topic: "DIRECT AND INDIRECT SPEECH",
    passage: "The diplomat stated, 'We will sign the bilateral treaty tomorrow morning.'\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "How should this direct statement be correctly transformed into reported speech, assuming the reporting verb is in the past tense ('stated')?",
    opts: [
      "The diplomat stated that they would sign the bilateral treaty the following morning",
      "The diplomat stated that we will sign the bilateral treaty tomorrow morning",
      "The diplomat stated whether they signed the treaty yesterday morning",
      "The diplomat asked that we sign the bilateral treaty right now"
    ],
    ans: 0,
    whyRight: "In reported speech with a past reporting verb, 'will' changes to 'would', 'we' changes to 'they', and 'tomorrow' changes to 'the following morning'.",
    wrongDiag: { 1: "Tense and time markers were not shifted correctly.", 2: "This changes a statement into a past tense question incorrectly.", 3: "This changes the statement into a request." }
  },
  {
    id: "QBING_M32",
    topic: "CONJUNCTIONS AND TRANSITIONS",
    passage: "Municipal authorities implemented strict water rationing measures; consequently, residential consumption dropped by twenty percent over the quarter.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What logical relationship does the conjunctive adverb 'consequently' establish between the two clauses?",
    opts: [
      "Cause and effect or result",
      "Contrast and direct opposition",
      "Chronological sequence of unrelated events",
      "Spatial proximity and location"
    ],
    ans: 0,
    whyRight: "'Consequently' indicates that the second clause is a direct result of the action in the first clause.",
    wrongDiag: { 1: "Contrast uses words like 'however' or 'conversely'.", 2: "It shows causation, not mere chronology.", 3: "It has nothing to do with spatial location." }
  },
  {
    id: "QBING_M33",
    topic: "MODAL VERBS",
    passage: "Candidates submitting applications after the midnight deadline need not expect their submissions to be reviewed by the selection panel.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What does the modal expression 'need not' express in this context?",
    opts: [
      "Lack of necessity or absence of obligation",
      "A strong physical inability to write an application",
      "A polite request for additional time",
      "Mandatory legal permission to submit late"
    ],
    ans: 0,
    whyRight: "'Need not' (or needn't) expresses that something is not necessary.",
    wrongDiag: { 1: "It refers to necessity, not physical ability.", 2: "It is not a polite request.", 3: "It means they shouldn't expect review, not that permission is granted." }
  },
  {
    id: "QBING_M34",
    topic: "VOCABULARY IN CONTEXT",
    passage: "The sudden resignation of the chief executive sent shockwaves through the market, precipitating a sharp decline in share prices.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "In this sentence, what is the meaning of the word 'precipitating'?",
    opts: [
      "Triggering or causing an event to happen suddenly",
      "Preventing or halting a financial downturn",
      "Documenting historical stock market transactions",
      "Slowly stabilizing volatile currency exchange rates"
    ],
    ans: 0,
    whyRight: "To precipitate means to cause an event (especially a bad one) to happen suddenly or prematurely.",
    wrongDiag: { 1: "It caused the decline, it didn't prevent it.", 2: "It is not about documenting history.", 3: "It caused volatility rather than stabilizing it." }
  },
  {
    id: "QBING_M35",
    topic: "VOCABULARY SYNONYM",
    passage: "The committee commended the research team for their meticulous attention to experimental detail and data accuracy.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "Which word is an exact synonym for 'meticulous' as used in the passage?",
    opts: [
      "Thorough, precise, and extremely careful",
      "Careless, rushed, and sloppy",
      "Ambiguous, vague, and uncertain",
      "Arrogant, boastful, and proud"
    ],
    ans: 0,
    whyRight: "'Meticulous' means showing great attention to detail; very careful and precise.",
    wrongDiag: { 1: "Careless is the antonym.", 2: "Ambiguous means unclear.", 3: "Arrogant relates to attitude, not attention to detail." }
  },
  {
    id: "QBING_M36",
    topic: "SUBJUNCTIVE MOOD",
    passage: "It is vital that every participant submit their research abstract before the conference registration portal closes.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "Why is the base verb 'submit' used instead of 'submits' after 'every participant'?",
    opts: [
      "It follows the impersonal expression 'It is vital that', requiring the mandative subjunctive mood",
      "The word 'participant' is interpreted as a past tense verb form",
      "The sentence is written in the passive voice with a modal auxiliary",
      "It represents a conditional statement with an omitted conjunction"
    ],
    ans: 0,
    whyRight: "Impersonal expressions of urgency or importance ('It is vital that') trigger the mandative subjunctive (base verb).",
    wrongDiag: { 1: "Participant is a noun.", 2: "It is in active mood.", 3: "It is not a conditional clause." }
  },
  {
    id: "QBING_M37",
    topic: "INVERSION FOR EMPHASIS",
    passage: "Not only did the renewable energy project reduce municipal carbon emissions, but it also lowered overall electricity costs for residents.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "Why is the auxiliary verb 'did' placed before the subject 'the renewable energy project'?",
    opts: [
      "Fronting negative or restrictive correlatives like 'Not only' triggers subject-auxiliary inversion",
      "The sentence is an interrogative question asking for public feedback",
      "It is a past perfect conditional structure with an inverted subject",
      "The subject is plural and requires inversion in formal writing"
    ],
    ans: 0,
    whyRight: "Opening a sentence with 'Not only' requires inversion of the subject and auxiliary verb in the first clause.",
    wrongDiag: { 1: "It is a declarative statement with a period.", 2: "It is not a conditional structure.", 3: "'The project' is singular." }
  },
  {
    id: "QBING_M38",
    topic: "PARTICIPLE CLAUSES",
    passage: "Encouraged by the positive preliminary results, the biotechnology firm decided to expand its clinical trial phases globally.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What does the past participle phrase 'Encouraged by the positive preliminary results' modify?",
    opts: [
      "The subject of the main clause ('the biotechnology firm')",
      "The direct object of the sentence ('its clinical trial phases')",
      "The adverbial location marker ('globally')",
      "The conjunction connecting the two clauses"
    ],
    ans: 0,
    whyRight: "Participial phrases function adjectivally to modify the subject of the main clause who experienced that feeling or state.",
    wrongDiag: { 1: "It modifies the firm that felt encouraged, not the trial phases.", 2: "It does not modify 'globally'.", 3: "It does not modify conjunctions." }
  },
  {
    id: "QBING_M39",
    topic: "CONDITIONAL SENTENCES",
    passage: "If the municipal council were to approve the zoning amendment tomorrow, construction on the community center could commence by autumn.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What type of conditional structure is used in this sentence, and what does it convey?",
    opts: [
      "Conditional Type 2, expressing a hypothetical or unlikely future situation and its probable result",
      "Conditional Type 1, expressing a guaranteed certainty in the immediate future",
      "Conditional Type 3, expressing a past unreal regret that cannot be changed",
      "Zero Conditional, stating an immutable scientific law of urban planning"
    ],
    ans: 0,
    whyRight: "Type 2 conditionals use 'if + past subjunctive (were to)' and 'modal + base verb' to express hypothetical future scenarios.",
    wrongDiag: { 1: "Type 1 uses simple present and future 'will'.", 2: "Type 3 refers to past unreal situations.", 3: "Zero conditional states scientific facts." }
  },
  {
    id: "QBING_M40",
    topic: "PASSIVE VOICE",
    passage: "Thousands of historical artifacts have been cataloged by museum curators over the past three decades.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the tense of the passive verb construction 'have been cataloged'?",
    opts: [
      "Present Perfect Passive",
      "Past Continuous Passive",
      "Future Perfect Passive",
      "Simple Past Active"
    ],
    ans: 0,
    whyRight: "'Have/has been + past participle' forms the present perfect passive tense.",
    wrongDiag: { 1: "Continuous would require 'being'.", 2: "Future perfect would use 'will have been'.", 3: "It is passive and present perfect, not simple past active." }
  },
  {
    id: "QBING_M41",
    topic: "COHESION AND REFERENCE",
    passage: "Artificial intelligence algorithms require vast amounts of labeled training data to recognize complex patterns. Without such robust datasets, their predictive accuracy degrades significantly.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What does the pronoun 'their' refer to in the second sentence?",
    opts: [
      "Artificial intelligence algorithms",
      "Vast amounts of labeled training data",
      "Complex patterns in the dataset",
      "Municipal planning authorities"
    ],
    ans: 0,
    whyRight: "'Their' is a possessive pronoun pointing back to 'Artificial intelligence algorithms' that possess predictive accuracy.",
    wrongDiag: { 1: "Data does not possess predictive accuracy in this context.", 2: "Patterns do not possess accuracy.", 3: "Municipal authorities are not mentioned here." }
  },
  {
    id: "QBING_M42",
    topic: "VOCABULARY IN CONTEXT",
    passage: "Despite facing intense political opposition, the senator remained resolute in her commitment to campaign finance reform.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the closest synonym for 'resolute' as used in the passage?",
    opts: [
      "Firm, unwavering, and determined",
      "Hesitant, doubtful, and fearful",
      "Compliant, yielding, and weak",
      "Indifferent, apathetic, and careless"
    ],
    ans: 0,
    whyRight: "'Resolute' means admirably purposeful, determined, and unwavering despite opposition.",
    wrongDiag: { 1: "Doubtful is the opposite of resolute.", 2: "Yielding is the antonym.", 3: "Apathetic means lacking emotion or concern." }
  },
  {
    id: "QBING_M43",
    topic: "RELATIVE CLAUSES",
    passage: "The laboratory equipment which was imported from Germany arrived at the research facility yesterday.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "Can the relative pronoun 'which' be omitted in the clause 'which was imported from Germany'?",
    opts: [
      "No, because it is the subject of the relative clause",
      "Yes, because relative pronouns can always be omitted freely",
      "Yes, provided that the verb 'was' is changed into a gerund",
      "No, because the sentence is written in the active voice"
    ],
    ans: 0,
    whyRight: "A relative pronoun can only be omitted when it is the object of the relative clause; here, 'which' is the subject of 'was imported'.",
    wrongDiag: { 1: "Relative pronouns cannot always be omitted when they function as subjects.", 2: "Changing verbs to gerunds is unnecessary.", 3: "The clause is passive, but that is not why omission fails." }
  },
  {
    id: "QBING_M44",
    topic: "GERUNDS AND INFINITIVES",
    passage: "The board of directors agreed to postpone the merger discussions until the fiscal audit was completed.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What follows the verb 'agreed' in the sentence?",
    opts: [
      "An infinitive with 'to' ('to postpone')",
      "A gerund ending in '-ing'",
      "A bare infinitive without 'to'",
      "A past participle clause"
    ],
    ans: 0,
    whyRight: "The verb 'agree' is grammatically followed by an infinitive with 'to'.",
    wrongDiag: { 1: "Gerunds do not follow agree directly.", 2: "Bare infinitives are incorrect here.", 3: "Past participles are incorrect here." }
  },
  {
    id: "QBING_M45",
    topic: "CAUSATIVE VERBS",
    passage: "Rather than fixing the machinery themselves, the factory managers had a certified technician inspect the assembly line.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What does the causative construction 'had a certified technician inspect' mean?",
    opts: [
      "The managers arranged for a certified technician to carry out the inspection",
      "The managers personally inspected every machine on the assembly line",
      "The technician forced the managers to repair the factory equipment",
      "The assembly line was dismantled by the factory managers"
    ],
    ans: 0,
    whyRight: "'Have someone do something' is a causative structure indicating that someone is engaged or arranged to perform a service.",
    wrongDiag: { 1: "The technician inspected it, not the managers personally.", 2: "The managers caused the technician to act, not vice versa.", 3: "Dismantling is not mentioned." }
  },
  {
    id: "QBING_M46",
    topic: "EXPLANATION TEXT",
    passage: "Auroras are luminous atmospheric phenomena triggered when charged solar particles collide with gases in Earth's upper atmosphere, exciting electrons and releasing photons of colored light.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "According to the passage, what causes the emission of colored light in auroras?",
    opts: [
      "Excited electrons releasing photons when solar particles collide with atmospheric gases",
      "The gravitational pull of celestial bodies acting upon ocean tides",
      "Chemical reactions between industrial pollutants and cloud water droplets",
      "Reflection of sunlight off polar ice sheets during winter solstice"
    ],
    ans: 0,
    whyRight: "The text explains that solar particles colliding with atmospheric gases excites electrons and releases photons.",
    wrongDiag: { 1: "Ocean tides are unrelated to auroras.", 2: "Industrial pollutants do not cause auroras.", 3: "Sunlight reflection does not cause auroras." }
  },
  {
    id: "QBING_M47",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of remote work emphasize increased employee autonomy and elimination of long commuting hours. Conversely, critics argue that physical isolation diminishes collaborative creativity and blurs boundaries between professional and personal life.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What balanced perspective does this discussion text provide regarding remote work?",
    opts: [
      "It weighs the advantages of autonomy and commute reduction against the drawbacks of isolation and blurred boundaries",
      "It proves that remote work has zero drawbacks and should replace all offices immediately",
      "It demonstrates that commuting hours are the sole factor influencing worker productivity",
      "It concludes that physical offices are completely unnecessary for human civilization"
    ],
    ans: 0,
    whyRight: "Discussion texts weigh contrasting viewpoints fairly; here, pros (autonomy, no commute) versus cons (isolation, blurred boundaries).",
    wrongDiag: { 1: "It presents both pros and cons, not zero drawbacks.", 2: "Commuting is only one of several factors mentioned.", 3: "It does not make such an extreme universal conclusion." }
  },
  {
    id: "QBING_M48",
    topic: "ANALYTICAL EXPOSITION",
    passage: "Investing in public green spaces yields substantial public health dividends by mitigating urban heat island effects, encouraging physical activity, and lowering stress levels among residents.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "How do the supporting points function in relation to the thesis in this analytical exposition?",
    opts: [
      "They provide specific health and environmental mechanisms supporting the thesis that green spaces are beneficial",
      "They contradict the thesis by arguing that parks increase municipal expenditures",
      "They recount historical events concerning urban architecture in ancient Rome",
      "They provide step-by-step instructions on how to plant trees in urban parks"
    ],
    ans: 0,
    whyRight: "The supporting points (mitigating heat, encouraging exercise, lowering stress) logically justify the thesis claim about health dividends.",
    wrongDiag: { 1: "They support the thesis, not contradict it.", 2: "No ancient Roman history is discussed.", 3: "Instructions on planting trees are not given." }
  },
  {
    id: "QBING_M49",
    topic: "NEWS ITEM TEXT",
    passage: "A rare oceanic trench expedition led by marine biologists has successfully documented three previously unknown species of bioluminescent cephalopods off the coast of New Zealand.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the primary newsworthy event reported in this excerpt?",
    opts: [
      "The discovery and documentation of three new bioluminescent cephalopod species",
      "The passage of international fishing regulations in New Zealand waters",
      "The invention of a new submarine designed for deep-sea navigation",
      "The cancellation of a marine biology expedition due to stormy weather"
    ],
    ans: 0,
    whyRight: "The headline event is successfully documenting three unknown species of bioluminescent cephalopods.",
    wrongDiag: { 1: "Fishing regulations are not mentioned.", 2: "Submarine invention is not mentioned.", 3: "The expedition was successful, not cancelled." }
  },
  {
    id: "QBING_M50",
    topic: "RECOUNT TEXT",
    passage: "During our archaeological field study in Jordan last autumn, our team uncovered a remarkably well-preserved mosaic floor depicting mythological scenes.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What key structural feature identifies this passage as a recount text?",
    opts: [
      "It uses past tense and personal pronouns ('our team') to recount a past real-life field experience",
      "It presents a persuasive argument advocating for increased funding in archaeology",
      "It outlines step-by-step instructions on how to clean ancient mosaics",
      "It explains the chemical composition of ancient floor tiles scientifically"
    ],
    ans: 0,
    whyRight: "Recount texts share past real-life experiences using past tense and first-person or third-person pronouns sequentially.",
    wrongDiag: { 1: "It recounts an event rather than arguing a political thesis.", 2: "No cleaning instructions are provided.", 3: "Chemical composition belongs to reports/explanations." }
  },
  {
    id: "QBING_M51",
    topic: "DESCRIPTIVE TEXT",
    passage: "The ancient temple complex of Borobudur features nine stacked platforms topped by a central dome, adorned with thousands of relief panels and carved Buddha statues.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the primary stylistic focus of descriptive texts such as the passage above?",
    opts: [
      "To portray the physical characteristics and specific details of a place or object vividly",
      "To provide a step-by-step assembly manual for architectural structures",
      "To argue for the preservation of historical monuments against tourism pressure",
      "To narrate a fictional legend about ancient kings and mystical deities"
    ],
    ans: 0,
    whyRight: "Descriptive texts focus on depicting specific locations or objects with vivid details.",
    wrongDiag: { 1: "Assembly manuals belong to procedures.", 2: "Political argumentation belongs to exposition.", 3: "Fictional legends belong to narratives." }
  },
  {
    id: "QBING_M52",
    topic: "DESCRIPTIVE TEXT",
    passage: "The ancient temple complex of Borobudur features nine stacked platforms topped by a central dome, adorned with thousands of relief panels and carved Buddha statues.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "According to the description, what is located at the top of Borobudur's stacked platforms?",
    opts: [
      "A central dome",
      "A subterranean royal tomb",
      "A modern glass observation deck",
      "An artificial water fountain"
    ],
    ans: 0,
    whyRight: "The text explicitly states it features nine stacked platforms 'topped by a central dome'.",
    wrongDiag: { 1: "Subterranean tombs are not mentioned.", 2: "Glass observation decks are modern and absent.", 3: "Water fountains are not mentioned." }
  },
  {
    id: "QBING_M53",
    topic: "ANNOUNCEMENT TEXT",
    passage: "Please be advised that the main university library will close early at 5:00 PM this Friday for scheduled electrical maintenance.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the primary purpose and tone of this announcement?",
    opts: [
      "To inform building occupants of an early closure and its scheduling reason concisely",
      "To invite students to a celebratory graduation party on Friday night",
      "To complain about the poor quality of campus electrical infrastructure",
      "To advertise commercial electronics for sale at the student store"
    ],
    ans: 0,
    whyRight: "Announcements inform people of schedule adjustments and reasons clearly and officially.",
    wrongDiag: { 1: "It is not a party invitation.", 2: "It is an official advisory, not a personal complaint.", 3: "It is not a commercial advertisement." }
  },
  {
    id: "QBING_M54",
    topic: "ANNOUNCEMENT TEXT",
    passage: "Please be advised that the main university library will close early at 5:00 PM this Friday for scheduled electrical maintenance.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "Why will the university library close early on Friday?",
    opts: [
      "For scheduled electrical maintenance",
      "To celebrate an annual national holiday",
      "Due to unexpected severe weather storms",
      "Because all staff members are attending a conference"
    ],
    ans: 0,
    whyRight: "The announcement states it closes early 'for scheduled electrical maintenance'.",
    wrongDiag: { 1: "National holidays are not mentioned.", 2: "Weather storms are not mentioned.", 3: "Staff conferences are not mentioned." }
  },
  {
    id: "QBING_M55",
    topic: "PROCEDURAL TEXT",
    passage: "To calibrate the digital spectrophotometer, first allow the instrument to warm up for twenty minutes, then insert the blank reference cuvette and press the zero button.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the first operational step required to calibrate the spectrophotometer?",
    opts: [
      "Allow the instrument to warm up for twenty minutes",
      "Insert the blank reference cuvette immediately",
      "Unplug the power cord from the wall socket",
      "Wipe the optical lenses with a dry paper towel"
    ],
    ans: 0,
    whyRight: "The text states to 'first allow the instrument to warm up for twenty minutes'.",
    wrongDiag: { 1: "Inserting cuvettes comes after warming up.", 2: "Unplugging would turn off the machine.", 3: "Wiping lenses is not the first step listed." }
  },
  {
    id: "QBING_M56",
    topic: "PROCEDURAL TEXT",
    passage: "To calibrate the digital spectrophotometer, first allow the instrument to warm up for twenty minutes, then insert the blank reference cuvette and press the zero button.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What grammatical mood is predominantly used to deliver instructions in this text?",
    opts: [
      "Imperative mood, using base verbs to command actions ('allow', 'insert', 'press')",
      "Subjunctive mood, expressing hypothetical doubts about equipment safety",
      "Past continuous mood, describing ongoing historical experiments",
      "Interrogative mood, asking questions about instrument performance"
    ],
    ans: 0,
    whyRight: "Procedural instructions use imperative verbs like allow, insert, and press.",
    wrongDiag: { 1: "Hypothetical doubts do not belong in procedures.", 2: "Past continuous is for past ongoing events.", 3: "Interrogative mood asks questions." }
  },
  {
    id: "QBING_M57",
    topic: "REPORT TEXT",
    passage: "Volcanoes are geological formations created when magma from Earth's mantle erupts through the crust, cooling and solidifying into rock over successive eruptions.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "How do scientific report texts differ from narrative texts in their content and presentation?",
    opts: [
      "Reports present generalized factual classifications using timeless present tense, whereas narratives tell stories",
      "Reports feature imaginative character dialogue and suspenseful plot twists",
      "Reports instruct readers on how to cook traditional meals step by step",
      "Reports recount personal holiday trips taken during summer vacations"
    ],
    ans: 0,
    whyRight: "Scientific reports provide objective factual classifications using timeless present tense.",
    wrongDiag: { 1: "Character dialogue belongs to narratives.", 2: "Cooking instructions belong to procedures.", 3: "Holiday trips belong to recounts." }
  },
  {
    id: "QBING_M58",
    topic: "REPORT TEXT",
    passage: "Volcanoes are geological formations created when magma from Earth's mantle erupts through the crust, cooling and solidifying into rock over successive eruptions.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "According to the report, what material erupts through Earth's crust to form volcanoes?",
    opts: [
      "Magma from Earth's mantle",
      "Molten plastic from industrial landfills",
      "Compressed atmospheric nitrogen gas",
      "Liquid water from subterranean aquifers"
    ],
    ans: 0,
    whyRight: "The text states that magma from Earth's mantle erupts through the crust.",
    wrongDiag: { 1: "Plastic is incorrect.", 2: "Nitrogen gas does not form volcanoes.", 3: "Subterranean water causes geysers, not magma-based volcanoes." }
  },
  {
    id: "QBING_M59",
    topic: "CAPTION TEXT",
    passage: "Researchers measuring glacial retreat rates using laser telemetry equipment near the terminus of Perito Moreno Glacier. [F. Mendez / Science Today]\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What vital elements are present in this effective photo caption?",
    opts: [
      "Actors, scientific activity, location, and proper photo attribution",
      "A fictional story about winter snow monsters",
      "Step-by-step instructions on baking bread",
      "Unrelated financial stock market summaries"
    ],
    ans: 0,
    whyRight: "Effective captions state who, what, where, and credit the photographer/source.",
    wrongDiag: { 1: "Fictional stories are irrelevant.", 2: "Baking instructions are out of context.", 3: "Stock market data has no relation." }
  },
  {
    id: "QBING_M60",
    topic: "CAPTION TEXT",
    passage: "Researchers measuring glacial retreat rates using laser telemetry equipment near the terminus of Perito Moreno Glacier. [F. Mendez / Science Today]\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What equipment are the researchers using according to the caption?",
    opts: [
      "Laser telemetry equipment",
      "Heavy construction bulldozers",
      "Commercial fishing nets",
      "Acoustic submarine sonar"
    ],
    ans: 0,
    whyRight: "The text specifies they are using laser telemetry equipment.",
    wrongDiag: { 1: "Bulldozers are not mentioned.", 2: "Fishing nets are incorrect.", 3: "Sonar is incorrect." }
  },
  {
    id: "QBING_M61",
    topic: "OFFERING HELP SERVICES",
    passage: "Your supervisor looks buried under piles of tax paperwork and says, 'I will never finish reviewing these files before tonight's deadline.' You respond, 'Let me take half of those files off your desk to help you finish on time.'\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What interpersonal function does your response serve?",
    opts: [
      "Offering assistance and practical help to resolve a stressful workload",
      "Rejecting a formal invitation to a company dinner party",
      "Complaining about office air conditioning temperatures",
      "Asking for a salary promotion review"
    ],
    ans: 0,
    whyRight: "Offering to take half the files is an act of offering practical assistance.",
    wrongDiag: { 1: "It is not a dinner invitation rejection.", 2: "It is not a complaint about air conditioning.", 3: "It is not a salary request." }
  },
  {
    id: "QBING_M62",
    topic: "VOCABULARY SYNONYM",
    passage: "The committee praised the lead investigator for her astute analysis of the complex financial fraud scheme.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "Which word is closest in meaning to 'astute' as used in the passage?",
    opts: [
      "Shrewd, perceptive, and highly discerning",
      "Foolish, careless, and naive",
      "Ambiguous, vague, and uncertain",
      "Slow, sluggish, and unobservant"
    ],
    ans: 0,
    whyRight: "'Astute' means having or showing an ability to accurately assess situations or people; shrewd.",
    wrongDiag: { 1: "Foolish is the antonym.", 2: "Ambiguous means unclear.", 3: "Sluggish is unrelated." }
  },
  {
    id: "QBING_M63",
    topic: "VOCABULARY ANTONYM",
    passage: "Although the initial trial results appeared promising, subsequent laboratory tests proved inconclusive.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is an exact antonym for the word 'inconclusive' as used in the passage?",
    opts: [
      "Definitive or decisive",
      "Uncertain or ambiguous",
      "Preliminary or tentative",
      "Incomplete or doubtful"
    ],
    ans: 0,
    whyRight: "'Inconclusive' means not leading to a firm conclusion; its exact antonym is definitive or decisive.",
    wrongDiag: { 1: "Uncertain is a synonym.", 2: "Tentative is a synonym.", 3: "Doubtful is a synonym." }
  },
  {
    id: "QBING_M64",
    topic: "PERSONIFICATION",
    passage: "The howling winter wind rattled the loose window panes, angrily demanding entry into the darkened farmhouse.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What figurative device is demonstrated by the wind 'angrily demanding entry'?",
    opts: [
      "Personification, attributing human emotions and demands to natural weather",
      "Hyperbole, exaggerating the physical temperature of the air",
      "Simile, comparing wind to a wild animal using 'like'",
      "Oxymoron, combining two contradictory terms in a single phrase"
    ],
    ans: 0,
    whyRight: "Personification gives human emotions and actions (demanding angrily) to the wind.",
    wrongDiag: { 1: "Hyperbole exaggerates numbers or size.", 2: "Simile requires 'like' or 'as'.", 3: "Oxymoron involves direct contradictions like 'deafening silence'." }
  },
  {
    id: "QBING_M65",
    topic: "IDENTIFYING FEELINGS",
    passage: "Drumming her fingers impatiently on the mahogany desk, Maya checked her wristwatch for the fourth time in two minutes as the overdue train whistle echoed.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What emotional state or attitude is best reflected by Maya's actions?",
    opts: [
      "Impatience, anxiety, and restless anticipation",
      "Relaxed serenity and peaceful meditation",
      "Complete indifference and boredom",
      "Aggressive anger and confrontational hostility"
    ],
    ans: 0,
    whyRight: "Drumming fingers impatiently and checking watches repeatedly signals anxiety and impatience.",
    wrongDiag: { 1: "Serenity involves calm posture, not drumming fingers.", 2: "Indifference means not caring, whereas she keeps checking time.", 3: "Confrontational hostility is not present." }
  },
  {
    id: "QBING_M66",
    topic: "GRAMMAR AND TENSES",
    passage: "By the time the archaeological expedition reached the remote valley floor, looters had already plundered the ancient burial chambers.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "Why is the past perfect tense ('had already plundered') used in the second clause?",
    opts: [
      "To show an action completed before another specific action in the past ('reached')",
      "To describe an ongoing event happening right now in the present",
      "To express a future prediction that will happen next year",
      "To state an immutable law of physics that never changes"
    ],
    ans: 0,
    whyRight: "Past perfect indicates an action finished prior to another past action (the arrival).",
    wrongDiag: { 1: "Present actions use simple present.", 2: "Future predictions use future tense.", 3: "Physical laws use simple present." }
  },
  {
    id: "QBING_M67",
    topic: "MODAL VERBS",
    passage: "Employees handling hazardous chemical waste ought to follow all safety protocols meticulously to prevent accidental exposure.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What does the modal phrase 'ought to' express in this workplace regulation?",
    opts: [
      "A strong moral or professional obligation and recommendation",
      "A weak physical inability to lift containers",
      "A past action that was abandoned midway",
      "Optional recreational preference"
    ],
    ans: 0,
    whyRight: "'Ought to' expresses duty, recommendation, or strong obligation.",
    wrongDiag: { 1: "It expresses duty, not physical ability.", 2: "It refers to present/general obligation, not past abandonment.", 3: "Safety protocols are not optional." }
  },
  {
    id: "QBING_M68",
    topic: "RELATIVE CLAUSES",
    passage: "The biomedical engineer who designed the prosthetic heart valve received a prestigious innovation award.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the grammatical role of the relative clause 'who designed the prosthetic heart valve'?",
    opts: [
      "To identify and modify the antecedent noun 'The biomedical engineer'",
      "To state the time when the innovation award ceremony occurred",
      "To express an emotional exclamation of surprise",
      "To link two independent sentences with contrasting meanings"
    ],
    ans: 0,
    whyRight: "The relative clause defines and identifies which engineer is being discussed.",
    wrongDiag: { 1: "It does not state time.", 2: "It does not express exclamation.", 3: "It modifies a noun rather than acting as a simple conjunction." }
  },
  {
    id: "QBING_M69",
    topic: "CAUSATIVE VERBS",
    passage: "Before launching the software update, the IT director had his engineering staff verify all security patches.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the meaning of the causative construction 'had his engineering staff verify'?",
    opts: [
      "The director arranged or instructed his staff to perform the verification task",
      "The director personally verified every security patch by himself",
      "The engineering staff forced the director to write the software code",
      "The security patches were deleted accidentally by the director"
    ],
    ans: 0,
    whyRight: "'Have someone do something' means to cause or arrange for someone to do a task.",
    wrongDiag: { 1: "The staff verified them, not the director personally.", 2: "The director directed the staff, not vice versa.", 3: "Deletion is incorrect." }
  },
  {
    id: "QBING_M70",
    topic: "PASSIVE VOICE",
    passage: "A groundbreaking archaeological discovery was announced by researchers at the annual science symposium yesterday.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "Why is the passive voice preferred in sentences like this news excerpt?",
    opts: [
      "To place emphasis on the discovery itself rather than the researchers who performed the work",
      "To express a hypothetical condition that never happened in reality",
      "To give a direct imperative command to the symposium attendees",
      "To describe an ongoing action continuing into the distant future"
    ],
    ans: 0,
    whyRight: "Passive voice highlights the object/receiver of the action (the discovery) rather than the agent.",
    wrongDiag: { 1: "It reports a real past event, not a hypothesis.", 2: "It is a statement, not a command.", 3: "It refers to a past event, not the future." }
  },
  {
    id: "QBING_H01",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The proliferation of synthetic media engenders a profound epistemological crisis. When audiovisual artifacts can be algorithmically fabricated with absolute verisimilitude, the foundational evidentiary status of digital recordings in legal and journalistic domains is systematically eviscerated.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the primary rhetorical implication of describing the rise of synthetic media as an 'epistemological crisis'?",
    opts: [
      "It highlights a fundamental threat to how society determines truth and verifiable knowledge",
      "It argues that computer science education should be banned in secondary schools",
      "It claims that traditional journalism has never relied on audiovisual evidence",
      "It suggests that digital recording devices will soon become completely obsolete"
    ],
    ans: 0,
    whyRight: "An epistemological crisis refers to a crisis concerning the nature and validation of knowledge ('how society determines truth').",
    wrongDiag: { 1: "The text does not call for banning computer science.", 2: "It states digital recordings *did* have evidentiary status previously.", 3: "Obsolescence of devices is not the core philosophical point." }
  },
  {
    id: "QBING_H02",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of aggressive geoengineering posit that stratospheric aerosol injection offers a vital emergency brake against runaway planetary warming. Conversely, detractors caution that manipulating planetary albedo introduces unpredictable hydrological disruptions, potentially devastating monsoonal agricultural systems across the Global South.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "How does the author construct the dialectical tension between the two perspectives?",
    opts: [
      "By contrasting the perceived benefits of climate mitigation against catastrophic regional risks",
      "By proving that geoengineering has successfully stabilized global monsoons for decades",
      "By dismissing technological innovation as entirely irrelevant to environmental policy",
      "By arguing that atmospheric aerosols have no measurable impact on global temperatures"
    ],
    ans: 0,
    whyRight: "The text balances geoengineering as a mitigation 'emergency brake' against risks of 'devastating monsoonal agricultural systems'.",
    wrongDiag: { 1: "It presents risks as potential and debated, not proven successes.", 2: "Technological innovation is central to the debate.", 3: "It acknowledges aerosols affect temperatures and albedo." }
  },
  {
    id: "QBING_H03",
    topic: "ADVANCED CONDITIONALS",
    passage: "Had regulatory bodies enforced rigorous algorithmic transparency audits years earlier, the systemic dissemination of misinformation could have been substantially mitigated.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "Which inference about past events is logically warranted by this counterfactual conditional?",
    opts: [
      "Regulatory bodies failed to enforce rigorous audits, leading to widespread misinformation",
      "Rigid audits were successfully enforced, which completely eradicated misinformation",
      "Misinformation was successfully contained because algorithms were audited early",
      "Regulatory bodies plan to conduct transparency audits in the distant future"
    ],
    ans: 0,
    whyRight: "A past counterfactual (Type 3) indicates the condition was unmet ('Had... enforced') and the negative outcome occurred.",
    wrongDiag: { 1: "Audits were *not* enforced.", 2: "Misinformation was not eradicated.", 3: "It refers to an unrealized past scenario." }
  },
  {
    id: "QBING_H04",
    topic: "SYNTACTIC INVERSION",
    passage: "Rarely does a contemporary legislative framework anticipate the blinding velocity of technological disruption.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What rhetorical effect is achieved by fronting the restrictive adverb 'Rarely' and inverting the subject and auxiliary?",
    opts: [
      "It heightens the emphatic gravity of the author's critique regarding legislative sluggishness",
      "It transforms a declarative observation into a direct interrogative inquiry",
      "It introduces a hypothetical past conditional scenario that never occurred",
      "It establishes a spatial coordinate for legal documents in parliamentary archives"
    ],
    ans: 0,
    whyRight: "Fronting restrictive adverbs like 'Rarely' triggers subject-auxiliary inversion for strong rhetorical emphasis.",
    wrongDiag: { 1: "It remains a declarative statement, not a question.", 2: "No conditional framing is present.", 3: "It relates to temporal adaptability, not spatial coordinates." }
  },
  {
    id: "QBING_H05",
    topic: "EDITORIAL REVIEW",
    passage: "While the director\\u2019s stylistic penchant for labyrinthine non-linear narratives yields moments of breathtaking kinetic energy, the overarching cinematic edifice ultimately collapses under the weight of its own pretentious ambiguity.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the reviewer's ultimate verdict on the film's artistic execution?",
    opts: [
      "Initial stylistic flair is ultimately ruined by excessive and pretentious ambiguity",
      "The film maintains flawless narrative coherence and profound intellectual depth",
      "Linear storytelling would have ruined the kinetic energy of the opening scenes",
      "The director successfully resolves every narrative puzzle by the conclusion"
    ],
    ans: 0,
    whyRight: "The reviewer acknowledges 'kinetic energy' but concludes the edifice 'collapses under... pretentious ambiguity'.",
    wrongDiag: { 1: "Coherence is criticized as pretentious ambiguity.", 2: "Linear storytelling is not advocated as a ruinous alternative.", 3: "Resolution is contradicted by collapsing under ambiguity." }
  },
  {
    id: "QBING_H06",
    topic: "IMPERSONAL PASSIVE",
    passage: "It is widely hypothesized that subterranean oceans beneath the ice crust of Europa might harbor primitive hydrothermal life forms.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What syntactic function does the impersonal opening 'It is widely hypothesized' serve?",
    opts: [
      "It distances the author from definitive assertion while reflecting general scientific consensus",
      "It gives a direct imperative command to space agency administrators",
      "It recounts a fully verified historical event that occurred in the nineteenth century",
      "It introduces a fictional narrative protagonist in an interstellar setting"
    ],
    ans: 0,
    whyRight: "Impersonal passive reporting ('It is hypothesized') allows academic caution and attributes claims to collective consensus.",
    wrongDiag: { 1: "It is a hypothesis, not a command.", 2: "It is speculative science, not a settled 19th-century history.", 3: "It is an expository report, not fiction." }
  },
  {
    id: "QBING_H07",
    topic: "MANDATIVE SUBJUNCTIVE",
    passage: "The international trade pact mandates that member states eliminate tariff barriers within a strictly enforced five-year transitional window.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "Why is the bare infinitive 'eliminate' used rather than 'eliminates' after 'member states'?",
    opts: [
      "The governing verb 'mandates' triggers the mandative subjunctive mood",
      "The phrase 'member states' is interpreted as an auxiliary verb form",
      "The sentence is written in the passive voice with a past participle",
      "It represents a conditional clause expressing past regret"
    ],
    ans: 0,
    whyRight: "Verbs of mandate or requirement ('mandates that') trigger the mandative subjunctive (base verb).",
    wrongDiag: { 1: "'Member states' is a noun subject.", 2: "The sentence is in active mood.", 3: "It is not expressing past regret." }
  },
  {
    id: "QBING_H08",
    topic: "PARTICIPLE CLAUSES",
    passage: "Having been battered by successive financial scandals, the conglomerate implemented sweeping corporate governance reforms.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the precise logical relationship established by the perfect passive participle clause?",
    opts: [
      "It denotes temporal antecedence and causal consequence leading to the reforms",
      "It indicates that corporate reforms occurred simultaneously with the scandals",
      "It introduces a hypothetical future contingency that might happen next year",
      "It functions as a relative clause modifying corporate governance boards"
    ],
    ans: 0,
    whyRight: "'Having been battered' indicates an action completed prior to the main clause, serving as the cause for the reforms.",
    wrongDiag: { 1: "It shows sequence, not simultaneous action.", 2: "It refers to past causes, not future contingencies.", 3: "It modifies the conglomerate, not governance boards." }
  },
  {
    id: "QBING_H09",
    topic: "CLEFT SENTENCES",
    passage: "It was not until the archival documents were declassified that historians understood the true geopolitical magnitude of the treaty.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What rhetorical function does the cleft sentence structure perform in this context?",
    opts: [
      "It places focal emphasis on the exact turning point when historical understanding was achieved",
      "It asks an interrogative question about the archival filing system",
      "It suggests that the geopolitical magnitude of the treaty remains entirely unknown",
      "It denies that the archival documents were ever declassified by authorities"
    ],
    ans: 0,
    whyRight: "Cleft structures ('It was not until... that...') highlight and draw focal attention to a specific temporal milestone.",
    wrongDiag: { 1: "It is a statement of historical fact, not a question.", 2: "It asserts that historians *did* understand it afterward.", 3: "It confirms declassification occurred." }
  },
  {
    id: "QBING_H10",
    topic: "VOCABULARY IN CONTEXT",
    passage: "The diplomat's equivocations during the press conference only served to obfuscate an already convoluted geopolitical impasse.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "In this sentence, what do the terms 'equivocations' and 'obfuscate' signify?",
    opts: [
      "Ambiguous, evasive statements intended to confuse or hide the truth",
      "Clear, transparent explanations designed to resolve financial debt",
      "Aggressive military threats issued to foreign ambassadors",
      "Rigid scientific calculations used in astronomical telemetry"
    ],
    ans: 0,
    whyRight: "Equivocations are evasive/ambiguous statements, and to obfuscate means to make obscure or unclear.",
    wrongDiag: { 1: "They made things convoluted, not clear or transparent.", 2: "They are verbal evasions, not military threats.", 3: "They are rhetorical ambiguities, not scientific calculations." }
  },
  {
    id: "QBING_H11",
    topic: "EXPLANATION TEXT",
    passage: "Biomagnetic navigation in migratory avians relies on cryptochromes\\u2014light-sensitive proteins in the retina that undergo quantum-entangled radical pair reactions influenced by geomagnetic field vectors.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "According to the passage, what microscopic mechanism underlies avian biomagnetic navigation?",
    opts: [
      "Quantum-entangled radical pair reactions within retinal cryptochromes",
      "Mechanical vibration of inner ear bones caused by seismic waves",
      "Thermal expansion of air sacs during seasonal temperature drops",
      "Chemical digestion of mineral-rich sedimentary rocks in gizzards"
    ],
    ans: 0,
    whyRight: "The text explicitly states navigation relies on cryptochromes undergoing 'quantum-entangled radical pair reactions'.",
    wrongDiag: { 1: "Inner ear bones and seismic waves are incorrect.", 2: "Thermal expansion is incorrect.", 3: "Gizzard digestion is incorrect." }
  },
  {
    id: "QBING_H12",
    topic: "HORTATORY EXPOSITION",
    passage: "Legislative bodies must enact stringent antitrust frameworks to dismantle monopolistic data silos before digital conglomerates completely stifle emergent market competition.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What core imperative underpins the author's hortatory argument?",
    opts: [
      "Urgent legislative intervention is required to curb corporate monopolies and protect competition",
      "Digital conglomerates should be granted total deregulation to accelerate innovation",
      "Market competition naturally eliminates monopolies without government intervention",
      "Antitrust laws are obsolete instruments in modern digital economies"
    ],
    ans: 0,
    whyRight: "The passage urges legislative bodies to enact antitrust frameworks to prevent monopolies from stifling competition.",
    wrongDiag: { 1: "It argues against corporate conglomerates, not for deregulation.", 2: "It argues market competition will be stifled without action.", 3: "It advocates for enacting antitrust laws, not dismissing them." }
  },
  {
    id: "QBING_H13",
    topic: "DISCUSSION TEXT",
    passage: "While proponents argue that automated algorithmic sentencing eliminates human cognitive bias from judicial rulings, critics contend that machine learning models merely perpetuate historical prejudices encoded within legacy training datasets.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What fundamental tension does the discussion highlight regarding judicial automation?",
    opts: [
      "The theoretical objectivity of algorithms versus the risk of perpetuating historical bias",
      "The exorbitant financial cost of installing computer servers in courtrooms",
      "The total elimination of all legal statutes in favor of pure mathematics",
      "The complete absence of historical datasets in modern criminal justice systems"
    ],
    ans: 0,
    whyRight: "The text weighs proponents' view of eliminating human bias against critics' warning of legacy dataset prejudice.",
    wrongDiag: { 1: "Financial costs are not discussed.", 2: "Legal statutes are not replaced by math.", 3: "The critique specifically centers on legacy datasets existing." }
  },
  {
    id: "QBING_H14",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The commodification of personal data has fundamentally altered the architecture of the modern internet. Surveillance capitalism operates on the extraction of behavioral surplus, transforming human experience into a predictable behavioral commodity.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "How does the author characterize the impact of data commodification on the internet?",
    opts: [
      "As a structural transformation driven by the extraction of behavioral surplus",
      "As a temporary marketing trend with negligible economic consequence",
      "As a benevolent philanthropic initiative designed to improve user privacy",
      "As a decentralized cooperative network owned entirely by everyday users"
    ],
    ans: 0,
    whyRight: "The text states it 'has fundamentally altered the architecture' through the extraction of behavioral surplus.",
    wrongDiag: { 1: "It is described as a fundamental structural alteration, not temporary.", 2: "It extracts data rather than improving privacy.", 3: "It describes surveillance capitalism, not a user-owned cooperative." }
  },
  {
    id: "QBING_H15",
    topic: "ADVANCED PASSIVE",
    passage: "Key structural vulnerabilities in the encryption protocol are reported to have been exploited by sophisticated actors prior to the patch release.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What does the passive construction 'are reported to have been exploited' convey about the events?",
    opts: [
      "Attributed third-party accounts suggest exploitation occurred before patching",
      "The software developers openly admitted to intentionally breaking the encryption",
      "The system vulnerabilities remain entirely undiscovered by security researchers",
      "The patch was released months before any vulnerabilities were identified"
    ],
    ans: 0,
    whyRight: "'Are reported to have been' attributes past completed actions to external sources/reports.",
    wrongDiag: { 1: "It reports exploitation, not intentional developer sabotage.", 2: "The text states vulnerabilities *are* reported as exploited.", 3: "Exploitation occurred *prior* to the patch release." }
  },
  {
    id: "QBING_H16",
    topic: "SUBJUNCTIVE MOOD",
    passage: "It is imperative that the research team verify every empirical data point before the peer-review manuscript is submitted.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "Why is the base verb 'verify' used rather than 'verifies'?",
    opts: [
      "The impersonal evaluative trigger 'It is imperative that' requires the mandative subjunctive",
      "The research team is treated as a plural noun entity in British grammar",
      "The sentence is constructed in the past continuous tense",
      "It represents a conditional statement with an inverted subject"
    ],
    ans: 0,
    whyRight: "Evaluative/urgent expressions ('It is imperative that') trigger the mandative subjunctive (base verb).",
    wrongDiag: { 1: "It follows subjunctive rules regardless of singular/plural subject agreement.", 2: "It is in subjunctive mood, not past continuous.", 3: "It is not conditional." }
  },
  {
    id: "QBING_H17",
    topic: "COHESION AND REFERENCE",
    passage: "Ecosystem stability often depends on keystone species whose ecological impacts are disproportionately large relative to their abundance. Their removal triggers cascading trophic collapses across entire biological communities.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What does the pronoun 'Their' refer to in the second sentence?",
    opts: [
      "Keystone species",
      "Ecological impacts",
      "Biological communities",
      "Trophic cascades"
    ],
    ans: 0,
    whyRight: "'Their' is an anaphoric possessive pronoun pointing back to 'keystone species'.",
    wrongDiag: { 1: "Impacts do not possess removal in this context.", 2: "Communities do not possess their own removal here.", 3: "Cascades are the result, not the possessor of removal." }
  },
  {
    id: "QBING_H18",
    topic: "VOCABULARY IN CONTEXT",
    passage: "Despite overwhelming empirical refutation, the fringe theorist tenaciously clung to his spurious hypotheses.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "In this context, what does the word 'spurious' mean?",
    opts: [
      "False, counterfeit, or logically unsound",
      "Validated, rigorous, and peer-reviewed",
      "Innovative, brilliant, and widely accepted",
      "Permanent, immutable, and mathematically absolute"
    ],
    ans: 0,
    whyRight: "Given 'overwhelming empirical refutation', arguments described as 'spurious' appear plausible on the surface but are false.",
    wrongDiag: { 1: "Validated is the opposite of spurious.", 2: "They were refuted, not brilliant or accepted.", 3: "They are false, not absolute truth." }
  },
  {
    id: "QBING_H19",
    topic: "INVERSION FOR EMPHASIS",
    passage: "Nowhere is this cultural dichotomy more pronounced than in the stark contrast between urban modernization and rural preservation.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What rhetorical purpose is served by fronting the negative locative adverbial 'Nowhere'?",
    opts: [
      "It creates dramatic emphasis by asserting the absolute extremity of the dichotomy",
      "It inquires about the geographical coordinates of urban modernization",
      "It introduces a hypothetical counterfactual past condition",
      "It describes a procedural step in architectural urban planning"
    ],
    ans: 0,
    whyRight: "Fronting 'Nowhere' and inverting the verb ('is this cultural dichotomy') maximizes rhetorical emphasis on the extreme contrast.",
    wrongDiag: { 1: "It is a declarative assertion, not a geographic inquiry.", 2: "It has no conditional structure.", 3: "It is rhetorical analysis, not a procedure manual." }
  },
  {
    id: "QBING_H20",
    topic: "MIXED CONDITIONALS",
    passage: "Had the monetary authorities recognized the inflationary signals earlier, interest rates would be significantly higher today.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What temporal timeline is blended in this mixed conditional sentence?",
    opts: [
      "A counterfactual past condition ('Had... recognized') resulting in a present ongoing consequence ('would be')",
      "A present ongoing habit resulting in a guaranteed future certainty",
      "A past regular action resulting in a completely unrelated past event",
      "A future hypothetical scenario resulting in a past completed error"
    ],
    ans: 0,
    whyRight: "Mixed conditionals blend a past unreal condition (Type 3) with a present result (Type 2).",
    wrongDiag: { 1: "It mixes past condition with present result, not habit with future.", 2: "It is counterfactual, not regular past action.", 3: "The condition is past, not future." }
  },
  {
    id: "QBING_H21",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The commodification of cognitive labor through generative AI models creates a profound systemic vulnerability. As proprietary algorithms ingest public intellectual output without attribution or compensation, the economic viability of independent scholarship faces an existential threat.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the primary economic argument presented regarding generative AI models?",
    opts: [
      "Uncompensated ingestion of intellectual output threatens the economic viability of independent scholarship",
      "Algorithmic generation completely eliminates the need for human intellectual labor in all sectors",
      "Proprietary algorithms guarantee fair compensation for every scholar whose work is ingested",
      "Scholarly output has no economic value in modern technology-driven markets"
    ],
    ans: 0,
    whyRight: "The text states that ingesting public output without attribution/compensation threatens the economic viability of independent scholarship.",
    wrongDiag: { 1: "It threatens scholarship rather than eliminating all labor universally.", 2: "The text highlights ingestion *without* compensation.", 3: "Scholarship is acknowledged as having economic viability that is threatened." }
  },
  {
    id: "QBING_H22",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of centralized digital surveillance argue that intercepting encrypted communications is essential for preempting transnational terrorism. Conversely, privacy advocates warn that state-monitored ledgers constitute an unprecedented apparatus of total financial surveillance.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "How does the author frame the debate surrounding centralized digital surveillance?",
    opts: [
      "By weighing efficiency and anti-crime benefits against the threat of total financial surveillance",
      "By proving that cryptographic ledgers have completely eliminated all global financial crime",
      "By arguing that privacy advocates support state-monitored surveillance apparatuses",
      "By concluding that transaction speeds are entirely irrelevant to modern monetary systems"
    ],
    ans: 0,
    whyRight: "The text contrasts transactional velocity/anti-crime benefits with privacy warnings about state surveillance.",
    wrongDiag: { 1: "It presents crime-fighting as an argument, not a proven complete eradication.", 2: "Privacy advocates warn *against* surveillance, not support it.", 3: "Transaction speeds are cited as a benefit by proponents." }
  },
  {
    id: "QBING_H23",
    topic: "ADVANCED CONDITIONALS",
    passage: "Had the geopolitical negotiators anticipated the systemic supply chain bottlenecks, the trade treaty would have incorporated flexible contingency clauses years ago.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What counterfactual reality is established by this Type 3 conditional sentence?",
    opts: [
      "Negotiators failed to anticipate bottlenecks, and the treaty lacked flexible contingency clauses",
      "Negotiators anticipated the bottlenecks, so the treaty successfully incorporated flexibility",
      "Supply chain bottlenecks were completely avoided because of flexible treaty clauses",
      "The trade treaty will incorporate contingency clauses in future diplomatic rounds"
    ],
    ans: 0,
    whyRight: "Type 3 counterfactuals express past unreal conditions: negotiators did not anticipate them, so the treaty did not have clauses.",
    wrongDiag: { 1: "Anticipation and flexibility were missed.", 2: "Bottlenecks were not avoided.", 3: "It refers to an unrealized past scenario, not future plans." }
  },
  {
    id: "QBING_H24",
    topic: "SYNTACTIC INVERSION",
    passage: "Scarcely had the archaeological excavation team secured the perimeter when torrential monsoon rains washed away the exposed trench strata.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What rhetorical and grammatical effect is achieved by the inverted structure 'Scarcely had... when...'?",
    opts: [
      "It emphasizes the immediate, disruptive succession of the rainfall right after securing the perimeter",
      "It turns the sentence into an interrogative question about monsoon weather patterns",
      "It expresses a permanent scientific law governing meteorological phenomena",
      "It provides step-by-step instructions on how to set up archaeological tents"
    ],
    ans: 0,
    whyRight: "Fronting 'Scarcely had' with subject-auxiliary inversion highlights an action happening immediately before another past event.",
    wrongDiag: { 1: "It is a declarative narrative statement, not a question.", 2: "It describes a specific historical event, not a permanent law.", 3: "It is not an instruction manual." }
  },
  {
    id: "QBING_H25",
    topic: "EDITORIAL CRITIQUE",
    passage: "While the philosophical underpinnings of the documentary offer a compelling critique of digital alienation, the heavy-handed editorializing and repetitive visual motifs reduce its intellectual resonance to a tedious lecture.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the reviewer's critical evaluation of the documentary?",
    opts: [
      "A compelling philosophical critique is undermined by heavy-handed and tedious presentation",
      "The documentary achieves flawless intellectual resonance through varied visual motifs",
      "Editorializing successfully elevated the film beyond its initial philosophical themes",
      "Digital alienation is praised as a universally positive technological milestone"
    ],
    ans: 0,
    whyRight: "The reviewer contrasts compelling philosophical underpinnings with heavy-handed editing reducing resonance to a tedious lecture.",
    wrongDiag: { 1: "Repetitive motifs and tediousness are criticized, not praised.", 2: "Editorializing is criticized as heavy-handed.", 3: "Digital alienation is critiqued, not praised." }
  },
  {
    id: "QBING_H26",
    topic: "IMPERSONAL PASSIVE",
    passage: "It is frequently posited that anthropogenic climate shifts accelerate biodiversity loss by disrupting delicate ecological interdependencies.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the function of the introductory impersonal structure 'It is frequently posited'?",
    opts: [
      "To attribute scientific claims to collective academic discourse while maintaining formal objective distance",
      "To give a direct imperative command to environmental policy makers",
      "To recount an isolated personal anecdote from a researcher's childhood",
      "To deny that anthropogenic climate shifts have any measurable ecological impact"
    ],
    ans: 0,
    whyRight: "Impersonal passive constructions allow authors to present academic hypotheses objectively.",
    wrongDiag: { 1: "It is a hypothesis, not a direct command.", 2: "It is general scientific theory, not a personal anecdote.", 3: "It affirms ecological disruption rather than denying it." }
  },
  {
    id: "QBING_H27",
    topic: "MANDATIVE SUBJUNCTIVE",
    passage: "The corporate governance charter insists that every executive officer divest from competing commercial ventures before assuming office.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "Why is the base verb 'divest' used instead of 'divests' after 'every executive officer'?",
    opts: [
      "The mandative subjunctive mood is triggered by the governing verb 'insists that'",
      "The phrase 'every executive officer' is grammatically treated as a plural pronoun",
      "The sentence is written in the past perfect passive tense",
      "It represents a conditional clause expressing unreal past regret"
    ],
    ans: 0,
    whyRight: "Verbs of insistence ('insists that') require the mandative subjunctive (base verb) regardless of subject singularity.",
    wrongDiag: { 1: "Executive officer is singular.", 2: "It is in active present subjunctive, not past passive.", 3: "It is not a conditional clause." }
  },
  {
    id: "QBING_H28",
    topic: "PARTICIPLE CLAUSES",
    passage: "Having been thoroughly vetted by independent auditing committees, the financial restructuring plan received unanimous board approval.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What syntactic role does the introductory participle phrase play in the sentence?",
    opts: [
      "It provides a causal precondition that occurred prior to board approval",
      "It functions as a relative clause identifying specific auditing committee members",
      "It expresses a future contingency that might happen during the next fiscal year",
      "It serves as the direct object of the verb 'received'"
    ],
    ans: 0,
    whyRight: "The perfect passive participle phrase shows an action completed prior to the main clause, explaining the cause of approval.",
    wrongDiag: { 1: "It modifies the restructuring plan, not identifying individual members.", 2: "It refers to a completed past precondition, not future contingency.", 3: "'The financial restructuring plan' is the subject." }
  },
  {
    id: "QBING_H29",
    topic: "CLEFT SENTENCES",
    passage: "It was through meticulous multi-spectral analysis that the conservators uncovered the hidden Renaissance sketch beneath the oil painting.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the primary rhetorical objective of this cleft sentence construction?",
    opts: [
      "To emphasize the specific method ('meticulous multi-spectral analysis') responsible for the discovery",
      "To ask an interrogative question about the chemical composition of oil paints",
      "To suggest that the hidden Renaissance sketch was never actually discovered",
      "To deny that conservators played any role in restoring the artwork"
    ],
    ans: 0,
    whyRight: "Cleft sentences ('It was through... that...') focus attention on a specific adjunct or instrument (multi-spectral analysis).",
    wrongDiag: { 1: "It is a declarative historical statement, not a question.", 2: "It confirms the sketch was uncovered.", 3: "It confirms conservators performed the analysis." }
  },
  {
    id: "QBING_H30",
    topic: "VOCABULARY IN CONTEXT",
    passage: "The politician's circuitous explanation of campaign contributions managed to obfuscate the core financial discrepancies.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "In this passage, what does the word 'circuitous' mean?",
    opts: [
      "Indirect, convoluted, and unnecessarily long",
      "Direct, transparent, and mathematically precise",
      "Concise, honest, and thoroughly detailed",
      "Aggressive, confrontational, and hostile"
    ],
    ans: 0,
    whyRight: "A circuitous explanation is indirect, winding, and convoluted, which helps obfuscate facts.",
    wrongDiag: { 1: "Direct and transparent are antonyms of circuitous.", 2: "Concise is the opposite of a winding explanation.", 3: "It describes style, not hostility." }
  },
  {
    id: "QBING_H31",
    topic: "EXPLANATION TEXT",
    passage: "Magnetoreception in homing pigeons involves ophthalmic iron-oxide platelets that mechanically gate stretch-sensitive ion channels, translating geomagnetic variations into neural impulses.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "According to the passage, how are geomagnetic variations translated into neural impulses?",
    opts: [
      "Through iron-oxide platelets mechanically gating stretch-sensitive ion channels in the eye",
      "Through thermal expansion of cranial bone structures during solar radiation",
      "Through chemical digestion of mineral deposits within the olfactory bulb",
      "Through auditory resonance produced by atmospheric pressure fluctuations"
    ],
    ans: 0,
    whyRight: "The text explains that iron-oxide platelets mechanically gate stretch-sensitive ion channels to translate variations into impulses.",
    wrongDiag: { 1: "Thermal expansion is incorrect.", 2: "Olfactory digestion is incorrect.", 3: "Auditory resonance is incorrect." }
  },
  {
    id: "QBING_H32",
    topic: "HORTATORY EXPOSITION",
    passage: "International regulatory bodies ought to enforce binding carbon tariffs on high-emission imports to prevent domestic industries from relocating to lax jurisdictions.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What strategic rationale justifies the author's call for carbon tariffs?",
    opts: [
      "To prevent carbon leakage and discourage industrial relocation to lax jurisdictions",
      "To subsidize fossil fuel extraction in developing global economies",
      "To eliminate international trade treaties entirely from global markets",
      "To reward high-emission corporations with tax exemptions"
    ],
    ans: 0,
    whyRight: "The text explicitly states carbon tariffs prevent industries from relocating to jurisdictions with lax rules.",
    wrongDiag: { 1: "It penalizes high emissions rather than subsidizing fossil fuels.", 2: "It advocates tariffs, not eliminating trade treaties.", 3: "It penalizes high emissions rather than giving tax exemptions." }
  },
  {
    id: "QBING_H33",
    topic: "DISCUSSION TEXT",
    passage: "Advocates of artificial intelligence in jurisprudence claim it standardizes sentencing consistency. Conversely, critics argue that algorithmic sentencing codifies systemic bias under an illusion of mathematical neutrality.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What core intellectual conflict is highlighted in this discussion of jurisprudence?",
    opts: [
      "Standardized sentencing consistency versus the codification of systemic bias under mathematical guise",
      "The complete abolition of criminal law in favor of computerized automation",
      "The exorbitant cost of purchasing supercomputers for municipal courthouses",
      "The total absence of historical crime data in modern judicial databases"
    ],
    ans: 0,
    whyRight: "The passage weighs AI's claimed consistency against critics' warnings of disguised systemic bias.",
    wrongDiag: { 1: "Criminal law is not abolished.", 2: "Hardware costs are not discussed.", 3: "The critique relies on historical data being encoded." }
  },
  {
    id: "QBING_H34",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The financialization of housing has transformed residential real estate from a social safety net into an extractive asset class, pricing out wage-earning demographics in global metropolitan centers.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "How does the author characterize the financialization of housing?",
    opts: [
      "As a structural shift turning homes into extractive assets that price out wage earners",
      "As a philanthropic initiative designed to provide affordable housing for all citizens",
      "As a temporary housing market fluctuation with zero long-term consequence",
      "As a government-funded social welfare program run by municipal cooperatives"
    ],
    ans: 0,
    whyRight: "The text describes housing transforming from a safety net into an extractive asset class pricing out workers.",
    wrongDiag: { 1: "It prices people out rather than providing affordable housing.", 2: "It is described as a fundamental transformation, not temporary.", 3: "It describes asset extraction, not public welfare cooperatives." }
  },
  {
    id: "QBING_H35",
    topic: "ADVANCED PASSIVE",
    passage: "Substantial regulatory penalties are rumored to have been levied against the multinational conglomerate for antitrust violations.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What does the passive construction 'are rumored to have been levied' imply about the information?",
    opts: [
      "The claim is circulating as unverified speculation rather than an official confirmation",
      "The multinational conglomerate publicly verified the penalty payment yesterday",
      "Regulatory bodies have officially dropped all antitrust investigations",
      "The penalties were paid in full prior to the antitrust violation occurring"
    ],
    ans: 0,
    whyRight: "'Are rumored to have been' indicates unverified hearsay or speculation.",
    wrongDiag: { 1: "Rumors differ from public verification.", 2: "Investigations resulted in rumored penalties, not dropped charges.", 3: "Penalties follow violations, they cannot precede them." }
  },
  {
    id: "QBING_H36",
    topic: "SUBJUNCTIVE MOOD",
    passage: "It is essential that every candidate demonstrate rigorous analytical proficiency before advancing to the final interview round.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "Why is the base verb 'demonstrate' used rather than 'demonstrates' after 'every candidate'?",
    opts: [
      "The evaluative necessity marker 'It is essential that' triggers the mandative subjunctive",
      "The word 'candidate' is treated as an irregular plural noun in academic prose",
      "The sentence is written in the past continuous tense",
      "It represents a conditional clause expressing past unreal regret"
    ],
    ans: 0,
    whyRight: "Expressions of essential necessity ('It is essential that') trigger the mandative subjunctive (base verb).",
    wrongDiag: { 1: "Candidate is singular.", 2: "It is in subjunctive mood, not past continuous.", 3: "It is not conditional." }
  },
  {
    id: "QBING_H37",
    topic: "COHESION AND REFERENCE",
    passage: "Epigenetic modifications alter gene expression without changing the underlying DNA sequence. These chemical tags respond dynamically to environmental stimuli, shaping cellular phenotypes over time.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What do the phrase 'These chemical tags' refer to in the second sentence?",
    opts: [
      "Epigenetic modifications",
      "Underlying DNA sequences",
      "Environmental stimuli",
      "Cellular phenotypes"
    ],
    ans: 0,
    whyRight: "'These chemical tags' is an anaphoric noun phrase referring back to 'Epigenetic modifications'.",
    wrongDiag: { 1: "DNA sequences are contrasted with the modifications.", 2: "Environmental stimuli are external triggers, not the tags themselves.", 3: "Cellular phenotypes are the resulting outcome." }
  },
  {
    id: "QBING_H38",
    topic: "VOCABULARY IN CONTEXT",
    passage: "Despite facing incontrovertible empirical refutation, the demagogue stubbornly adhered to his specious arguments.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "In this sentence, what does the word 'specious' mean?",
    opts: [
      "Superficially plausible but actually fallacious and unsound",
      "Rigorously tested, verified, and empirically proven true",
      "Brilliant, innovative, and universally accepted by scientists",
      "Permanent, immutable, and mathematically absolute"
    ],
    ans: 0,
    whyRight: "Given 'empirical refutation', arguments described as 'specious' appear plausible on the surface but are false.",
    wrongDiag: { 1: "Verified is the opposite of specious.", 2: "They were refuted, not accepted.", 3: "They are false arguments, not absolute truth." }
  },
  {
    id: "QBING_H39",
    topic: "INVERSION FOR EMPHASIS",
    passage: "Seldom has a technological paradigm shift elicited such profound societal reconfiguration in so short a timeframe.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What rhetorical effect is achieved by fronting the negative adverb 'Seldom' and inverting subject and auxiliary?",
    opts: [
      "It maximizes rhetorical emphasis by underscoring the exceptional nature of the paradigm shift",
      "It converts the declarative statement into an interrogative question about technology",
      "It introduces a counterfactual past conditional scenario that failed to occur",
      "It establishes a spatial coordinate for parliamentary committee hearings"
    ],
    ans: 0,
    whyRight: "Fronting restrictive/negative adverbs like 'Seldom' triggers inversion to create strong rhetorical emphasis.",
    wrongDiag: { 1: "It remains a declarative statement ending in a period.", 2: "No conditional structure is present.", 3: "It concerns temporal significance, not spatial coordinates." }
  },
  {
    id: "QBING_H40",
    topic: "MIXED CONDITIONALS",
    passage: "Had the central bank intervened with quantitative tightening sooner, asset price inflation would be far less volatile today.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What temporal elements are combined in this mixed conditional sentence?",
    opts: [
      "A past unreal condition (Type 3) combined with a present ongoing result (Type 2)",
      "A present habit combined with a guaranteed future certainty",
      "A past regular action combined with an unrelated past event",
      "A future hypothetical scenario combined with a past error"
    ],
    ans: 0,
    whyRight: "Mixed conditionals blend past unreal conditions ('Had... intervened') with present results ('would be').",
    wrongDiag: { 1: "It mixes past condition with present result, not habit with future.", 2: "It is counterfactual, not a regular past action.", 3: "The condition is past, not future." }
  },
  {
    id: "QBING_H41",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The commodification of academic publishing through exorbitant journal subscription fees creates a profound systemic barrier to scientific progress. When publicly funded research is locked behind corporate paywalls, dissemination slows, obstructing global collaboration and innovation.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the core argument presented against the commodification of academic publishing?",
    opts: [
      "Paywalls restrict access to publicly funded research, slowing global collaboration and innovation",
      "Corporate publishers guarantee free public access to all scientific discoveries worldwide",
      "Academic research does not require external funding or journal publication platforms",
      "Subscription fees permanently eliminate the need for peer review processes"
    ],
    ans: 0,
    whyRight: "The text states locking research behind paywalls obstructs collaboration and innovation.",
    wrongDiag: { 1: "Paywalls do the opposite of guarantee free access.", 2: "Research requires funding and publishing platforms.", 3: "Subscription fees do not eliminate peer review." }
  },
  {
    id: "QBING_H42",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of centralized digital surveillance argue that intercepting encrypted communications is essential for preempting transnational terrorism. Conversely, civil liberties advocates contend that institutionalizing backdoor access destroys fundamental encryption standards, exposing all citizens to pervasive espionage.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "How does the author construct the dialectical tension between national security and privacy?",
    opts: [
      "By balancing the anti-terrorism security claims against the threat of compromised encryption and pervasive espionage",
      "By proving that encryption standards have never been targeted by intelligence agencies",
      "By arguing that civil liberties advocates support transnational terrorist organizations",
      "By concluding that privacy rights are entirely irrelevant in modern digital societies"
    ],
    ans: 0,
    whyRight: "The text weighs anti-terrorism security claims against civil liberties warnings of compromised encryption.",
    wrongDiag: { 1: "Intelligence agencies targeting encryption is the central premise of the debate.", 2: "Advocates oppose backdoors, they don't support terrorism.", 3: "It presents privacy as a major argument, not irrelevant." }
  },
  {
    id: "QBING_H43",
    topic: "ADVANCED CONDITIONALS",
    passage: "Had international regulatory bodies enforced strict ecological standards decades earlier, the current rate of coral reef degradation could have been significantly curtailed.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What counterfactual reality is established by this Type 3 conditional sentence?",
    opts: [
      "Regulatory bodies failed to enforce strict standards early, and coral reefs experienced severe degradation",
      "Strict standards were enforced early, successfully halting all coral reef degradation",
      "Coral reefs were completely protected because ecological standards were universally adopted",
      "Regulatory bodies plan to enforce ecological standards in the coming centuries"
    ],
    ans: 0,
    whyRight: "Type 3 counterfactuals express past unreal conditions: standards were not enforced, so degradation occurred.",
    wrongDiag: { 1: "Standards were *not* enforced early.", 2: "Degradation was not halted.", 3: "It refers to an unrealized past scenario." }
  },
  {
    id: "QBING_H44",
    topic: "SYNTACTIC INVERSION",
    passage: "Scarcely had the diplomatic delegation signed the ceasefire accord when renewed artillery exchanges erupted along the contested border.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What rhetorical and grammatical effect is achieved by the inverted structure 'Scarcely had... when...'?",
    opts: [
      "It emphasizes the immediate, disruptive occurrence of artillery exchanges right after signing the accord",
      "It transforms the narrative statement into an interrogative question about military strategy",
      "It expresses a permanent scientific law governing atmospheric acoustics",
      "It provides step-by-step instructions on how to draft international treaties"
    ],
    ans: 0,
    whyRight: "Fronting 'Scarcely had' with subject-auxiliary inversion highlights an action happening immediately before another past event.",
    wrongDiag: { 1: "It is a declarative narrative statement, not a question.", 2: "It describes a specific historical event, not a scientific law.", 3: "It is not an instruction manual." }
  },
  {
    id: "QBING_H45",
    topic: "EDITORIAL CRITIQUE",
    passage: "While the filmmaker\\u2019s ambition to deconstruct historical mythmaking is commendable, the turgid pacing and overly didactic screenplay smother any genuine emotional engagement.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the reviewer's critical evaluation of the film?",
    opts: [
      "Ambitious thematic goals are undermined by slow pacing and a preachy, didactic script",
      "The film successfully achieves deep emotional engagement through lightning-fast pacing",
      "The didactic screenplay elevates the emotional resonance of the historical mythmaking",
      "Historical mythmaking is praised as an accurate representation of past events"
    ],
    ans: 0,
    whyRight: "The reviewer praises ambition but criticizes turgid pacing and didactic writing for smothering emotion.",
    wrongDiag: { 1: "Pacing is criticized as turgid (slow/swollen), not lightning-fast.", 2: "A didactic script is criticized for smothering emotion.", 3: "The goal is to *deconstruct* mythmaking." }
  },
  {
    id: "QBING_H46",
    topic: "IMPERSONAL PASSIVE",
    passage: "It is frequently posited that deep subsurface aquifers on Mars could sustain chemolithoautotrophic microbial ecosystems.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the function of the introductory impersonal structure 'It is frequently posited'?",
    opts: [
      "To attribute scientific claims to collective academic discourse while maintaining objective scholarly distance",
      "To give a direct imperative command to planetary space exploration engineers",
      "To recount an isolated personal anecdote from an astronomer's youth",
      "To deny that Martian aquifers contain any water or chemical compounds"
    ],
    ans: 0,
    whyRight: "Impersonal passive reporting allows authors to present academic hypotheses objectively.",
    wrongDiag: { 1: "It is a hypothesis, not a command.", 2: "It is scientific theory, not a personal anecdote.", 3: "It affirms the potential of aquifers rather than denying water." }
  },
  {
    id: "QBING_H47",
    topic: "MANDATIVE SUBJUNCTIVE",
    passage: "The institutional ethics code dictates that every clinical researcher disclose potential financial conflicts before patient enrollment commences.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "Why is the base verb 'disclose' used instead of 'discloses' after 'every clinical researcher'?",
    opts: [
      "The governing verb phrase 'dictates that' triggers the mandative subjunctive mood",
      "The phrase 'every clinical researcher' is grammatically treated as a plural pronoun",
      "The sentence is written in the past perfect passive tense",
      "It represents a conditional clause expressing past unreal regret"
    ],
    ans: 0,
    whyRight: "Verbs of requirement or dictation ('dictates that') require the mandative subjunctive (base verb).",
    wrongDiag: { 1: "Clinical researcher is singular.", 2: "It is in active present subjunctive, not past passive.", 3: "It is not a conditional clause." }
  },
  {
    id: "QBING_H48",
    topic: "PARTICIPLE CLAUSES",
    passage: "Having been extensively scrutinized by international auditors, the fiscal reform package secured final legislative ratification.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What syntactic role does the introductory participle phrase play in the sentence?",
    opts: [
      "It provides a causal precondition that occurred prior to legislative ratification",
      "It functions as a relative clause identifying specific international auditors",
      "It expresses a future contingency that might happen during the next fiscal session",
      "It serves as the direct object of the verb 'secured'"
    ],
    ans: 0,
    whyRight: "The perfect passive participle phrase shows an action completed prior to the main clause, explaining the cause for ratification.",
    wrongDiag: { 1: "It modifies the reform package, not individual auditors.", 2: "It refers to a completed past precondition, not future contingency.", 3: "'The fiscal reform package' is the subject." }
  },
  {
    id: "QBING_H49",
    topic: "CLEFT SENTENCES",
    passage: "It was through relentless empirical falsification that the scientific paradigm was ultimately revolutionized.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What is the primary rhetorical objective of this cleft sentence construction?",
    opts: [
      "To emphasize the specific mechanism ('relentless empirical falsification') responsible for the paradigm shift",
      "To ask an interrogative question about laboratory testing procedures",
      "To suggest that scientific paradigms never actually change over time",
      "To deny that empirical falsification played any role in scientific progress"
    ],
    ans: 0,
    whyRight: "Cleft sentences ('It was through... that...') focus attention on a specific adjunct or instrument (empirical falsification).",
    wrongDiag: { 1: "It is a declarative historical statement, not a question.", 2: "It confirms the paradigm was revolutionized.", 3: "It confirms falsification drove the revolution." }
  },
  {
    id: "QBING_H50",
    topic: "VOCABULARY IN CONTEXT",
    passage: "The philosopher's labyrinthine arguments served only to obfuscate the foundational tenets of his ethical framework.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "In this passage, what does the word 'obfuscate' mean?",
    opts: [
      "To render obscure, unclear, or intentionally confusing",
      "To clarify, illuminate, and explain transparently",
      "To validate scientifically through peer-reviewed trials",
      "To summarize concisely in a professional manual"
    ],
    ans: 0,
    whyRight: "To obfuscate means to make something obscure, unclear, or difficult to understand.",
    wrongDiag: { 1: "Clarify is the opposite of obfuscate.", 2: "Validation is unrelated to obfuscation.", 3: "Summarizing makes things clear, not obscure." }
  },
  {
    id: "QBING_H51",
    topic: "EXPLANATION TEXT",
    passage: "Photosynthetic carbon fixation in C4 plants minimizes photorespiratory loss by spatially separating initial carbon capture in mesophyll cells from the Calvin cycle in bundle-sheath cells.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "How do C4 plants minimize photorespiratory loss according to the passage?",
    opts: [
      "By spatially separating initial carbon capture from the Calvin cycle across different cell types",
      "By completely shutting down cellular respiration during intense daylight hours",
      "By storing chemical energy exclusively in subterranean root tubers",
      "By absorbing ultraviolet radiation directly through specialized leaf hairs"
    ],
    ans: 0,
    whyRight: "The text explains they minimize loss by 'spatially separating initial carbon capture... from the Calvin cycle'.",
    wrongDiag: { 1: "Cellular respiration is not shut down completely.", 2: "Root tubers are not the mechanism described.", 3: "Ultraviolet absorption is incorrect." }
  },
  {
    id: "QBING_H52",
    topic: "HORTATORY EXPOSITION",
    passage: "Metropolitan municipalities must implement comprehensive congestion pricing models to internalize the societal costs of vehicular emissions and reduce urban traffic gridlock.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What strategic policy action is advocated in the passage?",
    opts: [
      "Implementing comprehensive congestion pricing models in metropolitan areas",
      "Banning all commercial freight transport from entering urban city centers",
      "Subsidizing private automobile purchases for suburban commuters",
      "Abolishing public mass transit networks to reduce municipal budgets"
    ],
    ans: 0,
    whyRight: "The text explicitly urges municipalities to implement congestion pricing models.",
    wrongDiag: { 1: "Banning all freight is not recommended.", 2: "Subsidizing private cars contradicts reducing gridlock.", 3: "Abolishing mass transit contradicts reducing congestion." }
  },
  {
    id: "QBING_H53",
    topic: "DISCUSSION TEXT",
    passage: "Proponents of universal basic services argue that state-guaranteed housing, healthcare, and transit eradicate systemic precarity more effectively than cash stipends. Conversely, fiscal conservatives warn that state monopolies stifle service innovation and impose unsustainable taxation burdens.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What fundamental economic debate is addressed in the passage?",
    opts: [
      "State-guaranteed provision of essential services versus fiscal risks of taxation and stagnant innovation",
      "The complete abolition of all taxation in favor of private philanthropic donations",
      "The absolute superiority of cash stipends over every form of government intervention",
      "The total eradication of housing markets across global metropolitan centers"
    ],
    ans: 0,
    whyRight: "The text weighs universal basic services (housing, healthcare, transit) against fiscal conservative warnings of tax burdens and stifled innovation.",
    wrongDiag: { 1: "Abolishing all taxation is not discussed.", 2: "Cash stipends are mentioned as a comparison by proponents, not absolute superiority.", 3: "Housing markets are not entirely eradicated." }
  },
  {
    id: "QBING_H54",
    topic: "ANALYTICAL EXPOSITION",
    passage: "The gamification of financial trading platforms exploits behavioral vulnerabilities, transforming high-risk speculative instruments into addictive recreational pastimes for retail investors.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "How does the author characterize the gamification of trading platforms?",
    opts: [
      "As an exploitative mechanism turning high-risk speculation into addictive retail pastimes",
      "As a beneficial educational tool teaching financial literacy to young adults",
      "As a strictly regulated banking procedure overseen by international monetary funds",
      "As a philanthropic initiative designed to eliminate national debt"
    ],
    ans: 0,
    whyRight: "The text characterizes it as exploiting vulnerabilities to turn speculation into addictive pastimes.",
    wrongDiag: { 1: "It characterizes it as exploitative, not educational.", 2: "It is criticized for exploitation, not praised as regulated banking.", 3: "National debt is not mentioned." }
  },
  {
    id: "QBING_H55",
    topic: "ADVANCED PASSIVE",
    passage: "Key architectural flaws in the encryption framework are alleged to have been exploited by state-sponsored cyber actors prior to public disclosure.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What does the passive construction 'are alleged to have been exploited' convey about the security breach?",
    opts: [
      "Unverified third-party claims suggest exploitation occurred before public disclosure",
      "Software engineers publicly confessed to intentionally inserting backdoors",
      "Security researchers have conclusively proven that no breach ever took place",
      "The public disclosure occurred months before any cyber actors noticed the flaws"
    ],
    ans: 0,
    whyRight: "'Are alleged to have been' indicates unverified claims or reports of past actions.",
    wrongDiag: { 1: "Allegations differ from public engineer confessions.", 2: "It alleges a breach occurred, not that none took place.", 3: "Exploitation occurred *prior* to disclosure." }
  },
  {
    id: "QBING_H56",
    topic: "SUBJUNCTIVE MOOD",
    passage: "It is crucial that the biomedical research team publish all raw datasets before the peer-review symposium convenes.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "Why is the base verb 'publish' used rather than 'publishes' after 'the biomedical research team'?",
    opts: [
      "The evaluative necessity marker 'It is crucial that' triggers the mandative subjunctive",
      "The research team is treated as an irregular plural noun in technical prose",
      "The sentence is written in the past continuous tense",
      "It represents a conditional clause expressing past unreal regret"
    ],
    ans: 0,
    whyRight: "Expressions of critical necessity ('It is crucial that') trigger the mandative subjunctive (base verb).",
    wrongDiag: { 1: "It follows subjunctive rules regardless of team noun singularity/plurality.", 2: "It is in subjunctive mood, not past continuous.", 3: "It is not conditional." }
  },
  {
    id: "QBING_H57",
    topic: "COHESION AND REFERENCE",
    passage: "Telomeres protect linear chromosomes from degradation during cellular replication. With each mitotic division, these terminal DNA sequences progressively shorten.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What do the phrase 'these terminal DNA sequences' refer to in the second sentence?",
    opts: [
      "Telomeres",
      "Linear chromosomes",
      "Cellular replication events",
      "Mitotic divisions"
    ],
    ans: 0,
    whyRight: "'These terminal DNA sequences' is an anaphoric noun phrase referring back to 'Telomeres'.",
    wrongDiag: { 1: "Chromosomes contain telomeres, but telomeres specifically are the terminal sequences.", 2: "Replication events are processes.", 3: "Mitotic divisions are cellular processes." }
  },
  {
    id: "QBING_H58",
    topic: "VOCABULARY IN CONTEXT",
    passage: "Despite overwhelming empirical refutation, the pseudoscientist tenaciously clung to his mendacious assertions.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "In this sentence, what does the word 'mendacious' mean?",
    opts: [
      "Untruthful, deceptive, or intentionally fraudulent",
      "Empirically validated, honest, and peer-reviewed",
      "Brilliant, innovative, and universally accepted",
      "Mathematically absolute and immutable"
    ],
    ans: 0,
    whyRight: "Given 'empirical refutation', assertions described as 'mendacious' are untruthful or deceptive.",
    wrongDiag: { 1: "Validated and honest are antonyms of mendacious.", 2: "They were refuted, not brilliant or accepted.", 3: "They are false claims, not absolute truth." }
  },
  {
    id: "QBING_H59",
    topic: "INVERSION FOR EMPHASIS",
    passage: "Nowhere is the tension between technological acceleration and ecological preservation more acutely felt than in the Arctic circle.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What rhetorical purpose is served by fronting the negative locative adverbial 'Nowhere'?",
    opts: [
      "It creates dramatic emphasis by asserting the absolute extremity of the regional tension",
      "It inquires about the geographical coordinates of the Arctic circle",
      "It introduces a hypothetical counterfactual past condition",
      "It describes a procedural step in meteorological data collection"
    ],
    ans: 0,
    whyRight: "Fronting 'Nowhere' and inverting the verb maximizes rhetorical emphasis on the extreme tension.",
    wrongDiag: { 1: "It is a declarative assertion, not a geographic inquiry.", 2: "It has no conditional structure.", 3: "It is rhetorical analysis, not a procedure manual." }
  },
  {
    id: "QBING_H60",
    topic: "MIXED CONDITIONALS",
    passage: "Had international climate accords incorporated binding enforcement mechanisms decades ago, global carbon emissions would be significantly lower today.\n\nDetailed contextual background analysis:\nIn advanced English grammar and reading comprehension assessments, complex sentences and structural variations frequently test a student's ability to navigate subordinate clauses, passive voice transformations, subjunctive moods, and sophisticated vocabulary in context. Careful attention to cohesion markers, referential pronouns, and logical transitions is essential for accurate analysis and successful task completion across diverse literary and informational genres.",
    q: "What temporal elements are combined in this mixed conditional sentence?",
    opts: [
      "A past unreal condition (Type 3) combined with a present ongoing result (Type 2)",
      "A present habit combined with a guaranteed future certainty",
      "A past regular action combined with an unrelated past event",
      "A future hypothetical scenario combined with a past error"
    ],
    ans: 0,
    whyRight: "Mixed conditionals blend past unreal conditions ('Had... incorporated') with present results ('would be').",
    wrongDiag: { 1: "It mixes past condition with present result, not habit with future.", 2: "It is counterfactual, not a regular past action.", 3: "The condition is past, not future." }
  }
];
