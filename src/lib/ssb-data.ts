export interface SSBStep {
  day: number;
  title: string;
  description: string;
  activities: string[];
}

export const SSB_SCHEDULE: SSBStep[] = [
  {
    day: 0,
    title: "Reporting Day",
    description: "Candidates arrive at the Selection Center. Documentation and basic briefing.",
    activities: [
      "Reception at Railway Station",
      "Checking of Original Documents",
      "Allotment of Chest Numbers",
      "Briefing about the schedule"
    ]
  },
  {
    day: 1,
    title: "Screening Day",
    description: "The first hurdle. Most candidates are screened out on this day.",
    activities: [
      "OIR (Officers Intelligence Rating) Test",
      "PPDT (Picture Perception & Discussion Test)",
      "Story Writing",
      "Individual Narration",
      "Group Discussion"
    ]
  },
  {
    day: 2,
    title: "Psychology Test Day",
    description: "A series of written tests to evaluate your subconscious mind.",
    activities: [
      "TAT (Thematic Apperception Test) - 12 Slides",
      "WAT (Word Association Test) - 60 Words",
      "SRT (Situation Reaction Test) - 60 Situations",
      "SDT (Self Description Test)"
    ]
  },
  {
    day: 3,
    title: "GTO Day 1",
    description: "Outdoor group tasks to evaluate teamwork and leadership.",
    activities: [
      "Group Discussion (GD)",
      "Group Planning Exercise (GPE)",
      "Progressive Group Task (PGT)",
      "Half Group Task (HGT)",
      "Lecturette"
    ]
  },
  {
    day: 4,
    title: "GTO Day 2 & Interview",
    description: "Final outdoor tasks and potentially the personal interview.",
    activities: [
      "Individual Obstacles (IO)",
      "Command Task (CT)",
      "Final Group Task (FGT)",
      "Personal Interview (PI) - Can happen Day 2-4"
    ]
  },
  {
    day: 5,
    title: "Conference Day",
    description: "The final verdict. All officers collectively decide your recommendation.",
    activities: [
      "Closing Address",
      "Board Conference",
      "Announcement of Results",
      "Medicals for Recommended Candidates"
    ]
  }
];

export const TAT_IMAGE_PROMPTS = [
  "/tat-1.jpg",
  "/tat-2.jpg",
  "/tat-3.jpg",
  "/tat-4.jpg",
  "/tat-5.jpg"
];

export const WAT_WORDS = [
  "Responsibility", "Fear", "Success", "Country", "Failure", "Friend", "Enemy", "Weapon", "Peace", "Discipline"
];

export const SRT_SITUATIONS = [
  "He was going for an exam and saw an accident on the road. He...",
  "His team was losing a crucial match. He...",
  "He was alone in the forest and heard a strange noise. He...",
  "His parents wanted him to marry a girl he didn't like. He...",
  "He found a wallet full of cash on the street. He..."
];
