/**
 * Foundation Skills Master Catalog.
 * Skills are referenced by ID inside branches.js so new branches can reuse
 * or introduce new skills without duplicating UI logic.
 */
export const SKILL_STAGES = ['Beginner', 'Intermediate', 'Advanced Foundation'];

export const SKILLS = [
  {
    id: 'c-programming',
    title: 'C Programming',
    category: 'Programming',
    iconName: 'Terminal',
    estimatedHours: 18,
    shortDescription:
      'Learn how computers execute instructions, manage memory, and solve structured problems using C.',
    whyItMatters:
      'C is the primary first-semester engineering language in Tamil Nadu universities and builds deep clarity on memory, loops, arrays, and pointers.',
  },
  {
    id: 'python-programming',
    title: 'Python Programming',
    category: 'Programming',
    iconName: 'Code',
    estimatedHours: 16,
    shortDescription:
      'Write clean, readable code quickly with Python—ideal for beginners, automation, and AI/Data Science.',
    whyItMatters:
      'Python lets first-year students turn logic into working programs fast and serves as the gateway to AI, Data Science, and backend scripting.',
  },
  {
    id: 'c-python-programming',
    title: 'C & Python Dual Foundation',
    category: 'Programming',
    iconName: 'FileCode2',
    estimatedHours: 20,
    shortDescription:
      'Combine C’s low-level clarity with Python’s rapid scripting power for IT and Cyber Security workflows.',
    whyItMatters:
      'IT and Cyber Security engineers frequently read C-based system code while automating tasks and tools in Python.',
  },
  {
    id: 'dsa',
    title: 'Data Structures and Algorithms',
    category: 'Computer Science Core',
    iconName: 'GitBranch',
    estimatedHours: 22,
    shortDescription:
      'Organise data efficiently using arrays, linked lists, stacks, queues, trees, and foundational algorithms.',
    whyItMatters:
      'Strong DSA fundamentals turn basic coders into confident problem solvers ready for hackathons and technical interviews.',
  },
  {
    id: 'sql-dbms',
    title: 'SQL & Database Management (DBMS)',
    category: 'Data & Systems',
    iconName: 'Database',
    estimatedHours: 14,
    shortDescription:
      'Understand relational tables, keys, normalization, and writing SQL queries to store and retrieve data.',
    whyItMatters:
      'Every software app, data pipeline, and security audit relies on structured databases and accurate SQL queries.',
  },
  {
    id: 'web-development',
    title: 'Web Development Foundations',
    category: 'Application Development',
    iconName: 'Layout',
    estimatedHours: 18,
    shortDescription:
      'Create responsive web pages using semantic HTML5, modern CSS3 layouts, and interactive JavaScript.',
    whyItMatters:
      'Building visible websites early boosts student confidence and lets you showcase mini-projects online.',
  },
  {
    id: 'computer-fundamentals',
    title: 'Computer Fundamentals',
    category: 'Core Literacy',
    iconName: 'Monitor',
    estimatedHours: 10,
    shortDescription:
      'Understand hardware, binary numbers, memory, operating systems, files, and how software runs.',
    whyItMatters:
      'Essential for first-time computer learners to feel comfortable with terminology, keyboard shortcuts, and system concepts.',
  },
  {
    id: 'logical-problem-solving',
    title: 'Logical Problem Solving',
    category: 'Reasoning',
    iconName: 'Puzzle',
    estimatedHours: 12,
    shortDescription:
      'Develop step-by-step algorithmic thinking using flowcharts, dry runs, number patterns, and pseudocode.',
    whyItMatters:
      'Programming syntax is easy once you know how to break a problem down into small logical steps.',
  },
  {
    id: 'english-communication',
    title: 'Technical English Communication',
    category: 'Career & Fluency',
    iconName: 'MessageSquareText',
    estimatedHours: 12,
    shortDescription:
      'Build confidence reading technical documentation, writing clear project notes, and explaining code in English.',
    whyItMatters:
      'Helps Tamil-medium learners transition smoothly to English textbooks, lab viva questions, and team presentations.',
  },
  {
    id: 'math-statistics',
    title: 'Mathematics & Statistics',
    category: 'Mathematics',
    iconName: 'Sigma',
    estimatedHours: 16,
    shortDescription:
      'Master descriptive statistics, probability, matrices, and calculus ideas behind Data Science.',
    whyItMatters:
      'Without statistics, charts and machine learning metrics are just guesswork—math gives your analysis precision.',
  },
  {
    id: 'math-ai-ds',
    title: 'Mathematics for AI and Data Science',
    category: 'Mathematics',
    iconName: 'Calculator',
    estimatedHours: 18,
    shortDescription:
      'Connect vectors, matrices, derivatives, and probability directly to how AI models learn from data.',
    whyItMatters:
      'Understanding the math behind AI separates tool users from true AI engineers.',
  },
  {
    id: 'data-analysis-viz',
    title: 'Data Analysis and Visualisation',
    category: 'Data Science',
    iconName: 'PieChart',
    estimatedHours: 16,
    shortDescription:
      'Clean datasets, compute insights with NumPy & Pandas, and tell clear stories with charts.',
    whyItMatters:
      'Data cleaning and exploratory visualization make up most real-world Data Science and AI project work.',
  },
  {
    id: 'intro-ml',
    title: 'Introduction to Machine Learning',
    category: 'AI & ML',
    iconName: 'Bot',
    estimatedHours: 16,
    shortDescription:
      'Learn supervised vs unsupervised learning, regression, classification, and model evaluation basics.',
    whyItMatters:
      'Gives Data Science freshers a clear conceptual map before diving into complex deep learning frameworks.',
  },
  {
    id: 'intro-ai-ml',
    title: 'Introduction to AI & Machine Learning',
    category: 'AI & ML',
    iconName: 'Sparkles',
    estimatedHours: 16,
    shortDescription:
      'Explore intelligent agents, search, supervised ML workflows, and responsible AI fundamentals.',
    whyItMatters:
      'Sets a structured first-year foundation for AI & DS students so advanced semesters feel intuitive.',
  },
  {
    id: 'linear-algebra',
    title: 'Linear Algebra',
    category: 'Mathematics',
    iconName: 'Grid3x3',
    estimatedHours: 14,
    shortDescription:
      'Study vectors, dot products, matrices, transformations, and eigenvalues in an intuitive way.',
    whyItMatters:
      'Neural networks and modern AI embeddings operate almost entirely through linear algebra operations.',
  },
  {
    id: 'probability-statistics',
    title: 'Probability and Statistics',
    category: 'Mathematics',
    iconName: 'Dice5',
    estimatedHours: 14,
    shortDescription:
      'Understand randomness, Bayes theorem, distributions, variance, and hypothesis testing.',
    whyItMatters:
      'Machine learning predictions are probabilistic; this skill helps you reason accurately about uncertainty.',
  },
  {
    id: 'ai-ml-foundations',
    title: 'Artificial Intelligence & ML Foundations',
    category: 'AI & ML',
    iconName: 'Cpu',
    estimatedHours: 18,
    shortDescription:
      'Build end-to-end mini ML thinking: data splitting, feature scaling, linear models, and decision trees.',
    whyItMatters:
      'Prepares CSE (AI & ML) students to build meaningful first-year mini projects.',
  },
  {
    id: 'computer-networks',
    title: 'Computer Networks',
    category: 'Infrastructure',
    iconName: 'Network',
    estimatedHours: 15,
    shortDescription:
      'Learn how IP addresses, DNS, HTTP, TCP/UDP, and the OSI layers move data across the internet.',
    whyItMatters:
      'Crucial for both IT infrastructure engineers and Cyber Security learners analyzing network traffic.',
  },
  {
    id: 'os-linux',
    title: 'Operating Systems & Linux',
    category: 'Systems',
    iconName: 'Server',
    estimatedHours: 15,
    shortDescription:
      'Understand processes, memory, file permissions, and essential Linux terminal commands.',
    whyItMatters:
      'Almost all cloud servers, development containers, and security toolkits run on Linux.',
  },
  {
    id: 'basic-electronics',
    title: 'Basic Electronics & Circuits',
    category: 'Electronics',
    iconName: 'Zap',
    estimatedHours: 15,
    shortDescription:
      'Understand voltage, current, Ohm’s law, resistors, capacitors, diodes, and simple breadboard circuits.',
    whyItMatters:
      'Forms the physical backbone of ECE before studying microcontrollers, VLSI, or embedded systems.',
  },
  {
    id: 'digital-electronics',
    title: 'Digital Electronics',
    category: 'Electronics',
    iconName: 'Binary',
    estimatedHours: 15,
    shortDescription:
      'Master number systems, logic gates, Boolean algebra, combinational circuits, and flip-flops.',
    whyItMatters:
      'Digital logic bridges electronics hardware and computer architecture.',
  },
  {
    id: 'engineering-math',
    title: 'Engineering Mathematics',
    category: 'Mathematics',
    iconName: 'FunctionSquare',
    estimatedHours: 16,
    shortDescription:
      'Strengthen matrices, differential calculus, and complex numbers needed across ECE subjects.',
    whyItMatters:
      'Signals, communication systems, and circuit analysis all depend on clean first-year engineering math.',
  },
  {
    id: 'python-iot',
    title: 'Python Programming & IoT Fundamentals',
    category: 'Embedded & IoT',
    iconName: 'Radio',
    estimatedHours: 16,
    shortDescription:
      'Use Python basics alongside sensor concepts, GPIO thinking, and IoT data flow.',
    whyItMatters:
      'Helps ECE students connect hardware sensors to modern software dashboards and edge devices.',
  },
  {
    id: 'cybersecurity-fundamentals',
    title: 'Cybersecurity Fundamentals',
    category: 'Security',
    iconName: 'Lock',
    estimatedHours: 16,
    shortDescription:
      'Learn the CIA triad, authentication, common web threats, cryptography basics, and ethical defense.',
    whyItMatters:
      'Gives Cyber Security freshers a disciplined, ethical security mindset from their very first semester.',
  },
];

export const SKILLS_BY_ID = Object.fromEntries(SKILLS.map((s) => [s.id, s]));

export function getSkillById(skillId) {
  return SKILLS_BY_ID[skillId] || null;
}

export function getSkillsForBranch(branch) {
  if (!branch) return [];
  return branch.skillIds.map((id) => SKILLS_BY_ID[id]).filter(Boolean);
}
