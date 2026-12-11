/**
 * Supported Institutions (Phase 1 focuses on Rathinam Technical Campus;
 * Phase 2 architecture allows adding additional colleges via structured data).
 */
export const COLLEGES = [
  {
    id: 'rathinam-technical-campus',
    name: 'Rathinam Technical Campus',
    location: 'Coimbatore, Tamil Nadu, India',
    shortName: 'RTC Coimbatore',
    isDefault: true,
    isOfficiallyEndorsed: false,
    note: 'Independent student skill-development initiative tailored for first-year engineering students.',
  },
  {
    id: 'other-engineering-college',
    name: 'Other Engineering College (Phase 2 Ready)',
    location: 'Tamil Nadu / India',
    shortName: 'Other Institution',
    isDefault: false,
    isOfficiallyEndorsed: false,
    note: 'Flexible institution entry for students joining from partner or external campuses.',
  },
];

export const ACADEMIC_YEARS = [
  { id: 'year-1', label: '1st Year (First-Year Foundation)' },
  { id: 'year-2', label: '2nd Year (Core Transition)' },
  { id: 'year-3', label: '3rd Year (Specialization)' },
  { id: 'year-4', label: '4th Year (Placement & Projects)' },
];

export const LEARNING_LANGUAGES = [
  { id: 'Both', label: 'Tamil + English (Recommended)', description: 'Learn concepts in Tamil and build English technical fluency.' },
  { id: 'Tamil', label: 'Tamil (தமிழ்)', description: 'Prioritise Tamil-medium explanations and Tamil video playlists.' },
  { id: 'English', label: 'English', description: 'Prioritise English tutorials, documentation, and terminology.' },
];

export const SKILL_LEVELS = [
  { id: 'Beginner', label: 'Beginner', description: 'New to coding or starting from the very basics.' },
  { id: 'Intermediate', label: 'Intermediate', description: 'Know basic syntax and ready for structured problem solving.' },
  { id: 'Advanced', label: 'Advanced', description: 'Comfortable with fundamentals and building foundation projects.' },
];

export const DAILY_TARGETS = [15, 30, 45, 60];
