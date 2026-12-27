export const researchPaper = {
  title:
    'Design and Empirical Evaluation of GreenTrack: Assessing Usability, User Engagement, and Perceived Usefulness of a Gamified Carbon Footprint Tracking System',
  shortTitle: 'Design and Empirical Evaluation of GreenTrack',
  author: 'Bishant Prasad Bidari',
  status: 'Scheduled for Publication — January 8, 2027',
  statusBadge: 'Forthcoming · Jan 8, 2027',
  studyPeriod: 'August 2025 – February 2026',
  sampleSize: 'N = 32 verified first-time users (100% completion across 19 Likert items & 128 open-ended text entries)',
  pdfUrl: '/assets/research/GreenTrack-Research-Paper.pdf',
  pdfFilename: 'GreenTrack-Empirical-Evaluation-Bishant-Prasad-Bidari.pdf',
  githubUrl: 'https://github.com/Bishant-repo/GreenTrack',
  caseStudyUrl: '/projects/greentrack',
  keywords: [
    'Behavior Change',
    'Carbon Footprint',
    'Eco-Feedback',
    'Empirical Evaluation',
    'Gamification',
    'Persuasive Technology',
    'SDG 13',
    'Sustainable HCI',
  ],
  abstract:
    'Household and individual behaviors across transportation, dietary choices, and domestic energy consumption account for a substantial share of global greenhouse gas emissions, yet individuals frequently lack accessible, engaging tools to translate routine daily actions into interpretable carbon impacts. This paper extends the system-design contribution of GreenTrack—a gamified, web-based personal carbon footprint tracking system built on Flask, MySQL, and Chart.js—into an exploratory, cross-sectional, mixed-methods empirical evaluation with N = 32 verified first-time users across three sessions (21 August 2025, 22 August 2025, and 25 February 2026).',
  objectives: [
    'Assess the perceived usability and navigability of GreenTrack among first-time users.',
    'Evaluate perceived usefulness for understanding personal carbon footprint and environmental impact.',
    'Examine user perceptions of gamification features (streaks, points, badges, eco-tips, quizzes) and regular usage intention.',
    'Examine the perceived usefulness and operational comprehensibility of the integrated carbon marketplace.',
    'Identify user-reported challenges, conceptual barriers, and concrete HCI engineering improvements.',
  ],
  researchQuestions: [
    {
      id: 'RQ1',
      question: 'How do first-time users perceive the usability and navigability of GreenTrack?',
      finding:
        'Strong visual appeal and effortless daily entry (Q3: M = 4.66; Q4 calculator: M = 4.88; Q5 dashboard: M = 4.84; Dimension 1 M = 4.53, α = 0.76), tempered by logical feature organization (Q7: M = 3.69) and browser-only constraints.',
    },
    {
      id: 'RQ2',
      question: 'How useful do users perceive GreenTrack to be for understanding their personal carbon footprint?',
      finding:
        'Highest-rated dimension overall (Dimension 3: M = 4.70, SD = 0.34, α = 0.67). Users rated practical sustainable guidance (Q12: M = 4.81) and footprint comprehension (Q10: M = 4.72) highly, while 37.5% wanted backend emission factors made transparent.',
    },
    {
      id: 'RQ3',
      question: 'How do users perceive gamification features, and to what extent do they intend to continue using the system?',
      finding:
        '93.8% agreed or strongly agreed gamification motivated tracking (Q8: M = 4.50), yet regular usage intention was more moderate (Q9: M = 4.34; α = 0.47) — echoing retention literature showing initial motivation does not automatically translate into routine habit without mobile access and social loops.',
    },
    {
      id: 'RQ4',
      question: 'How do users perceive the usefulness and comprehensibility of GreenTrack’s carbon marketplace?',
      finding:
        'Uncovered a pronounced Value–Comprehension Dissociation: users strongly valued the marketplace (Q19: M = 4.66; 65.6% qualitative endorsement) yet scored operational understanding lowest across the study (Q17: M = 3.47, SD = 0.80), with 68.8% citing confusion over credit mechanics and buying vs. selling flows.',
    },
    {
      id: 'RQ5',
      question: 'What challenges, limitations, and improvements do users identify through open-ended feedback?',
      finding:
        'Inductive thematic coding of 128 responses surfaced top engineering priorities: mobile application access (75.0%), clearer marketplace flows (68.8%), transparent calculation logic (37.5%), and post-pledge impact verification (25.0%).',
    },
  ],
  methodology: {
    design: 'Exploratory, cross-sectional, mixed-methods single-session user evaluation (explicitly framed as first-impression perception study rather than a longitudinal retention trial).',
    sessions: [
      { date: '21 August 2025', count: 17, share: '53.1%' },
      { date: '22 August 2025', count: 8, share: '25.0%' },
      { date: '25 February 2026', count: 7, share: '21.9%' },
    ],
    demographics: '71.9% aged 18–24 (n = 23), 21.9% aged 25–35 (n = 7), 6.3% aged 35–44 (n = 2); 100% verified first-time users.',
    instrument: '19 five-point Likert-scale statements across four theoretical dimensions (Cronbach’s α per dimension) triangulated with 4 open-ended diagnostic questions (128 text cells) via inductive thematic analysis.',
  },
  dimensions: [
    { name: 'Usefulness & Environmental Awareness (Q10–Q14)', mean: 4.70, sd: 0.34, median: 4.80, alpha: '0.67' },
    { name: 'Usability & Interface Experience (Q1–Q7)', mean: 4.53, sd: 0.35, median: 4.71, alpha: '0.76' },
    { name: 'Engagement & Intention to Use (Q8–Q9)', mean: 4.42, sd: 0.56, median: 4.50, alpha: '0.47' },
    { name: 'Carbon Marketplace Perceptions (Q15–Q19)', mean: 4.29, sd: 0.40, median: 4.20, alpha: '0.61' },
  ],
  themes: [
    { code: 'T1', label: 'Mobile & multi-platform access deficit', role: 'Barrier / Priority', count: 24, percent: 75.0 },
    { code: 'T2', label: 'Carbon marketplace & credit opacity', role: 'Difficulty', count: 22, percent: 68.8 },
    { code: 'T3', label: 'Clean UI, minimalism & visual charts', role: 'System Strength', count: 21, percent: 65.6 },
    { code: 'T4', label: 'Perceived value of carbon marketplace', role: 'System Strength', count: 21, percent: 65.6 },
    { code: 'T5', label: 'Backend calculation & offset logic opacity', role: 'Difficulty', count: 12, percent: 37.5 },
    { code: 'T6', label: 'Gamification, quizzes & social leaderboard requests', role: 'Strength / Request', count: 12, percent: 37.5 },
    { code: 'T7', label: 'Pledge tracking & impact measurement', role: 'Difficulty', count: 8, percent: 25.0 },
    { code: 'T8', label: 'Smooth onboarding / zero difficulties', role: 'System Strength', count: 5, percent: 15.6 },
  ],
  designRecommendations: [
    {
      title: 'Clarify Carbon Marketplace Mental Model',
      detail:
        'Replace ambiguous credit labels with progressive-disclosure tooltips explaining CO₂-to-credit conversion (1 credit = 1,000 kg CO₂), voluntary purchasing vs. non-monetary eco-points, and post-pledge verification milestones.',
    },
    {
      title: 'Expose Transparent “White-Box” Emission Factors',
      detail:
        'Add an expandable “How is this calculated?” breakdown on logging and dashboard views detailing exact emission factors for transport distance, diet category, and energy tier.',
    },
    {
      title: 'Prioritize Mobile-First Delivery via PWA',
      detail:
        'Leverage GreenTrack’s decoupled Flask REST API to ship an installable Progressive Web App with daily reminder and streak alerts before investing in separate native clients.',
    },
    {
      title: 'Reorganize Information Architecture by User Task',
      detail:
        'Group capabilities into clear functional zones: Daily Tracking & Eco-Feedback, Learning & Gamification, and Offset Actions.',
    },
    {
      title: 'Introduce Opt-In Peer & Community Mechanics',
      detail:
        'Add privacy-preserving opt-in friend groups and shared sustainability challenges to counter novelty decay after initial exploration.',
    },
  ],
  images: {
    architecture: '/assets/projects/greentrack-architecture.webp',
    ui: '/assets/projects/greentrack-ui.webp',
    quantitative: '/assets/research/greentrack-quantitative.webp',
    presentation: '/assets/profile/speaking-editorial.webp',
  },
};
