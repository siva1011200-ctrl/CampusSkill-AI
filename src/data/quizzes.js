/**
 * Practice & Self-Assessment Question Bank.
 * Supports MCQs, Code Output Challenges, and Logical Reasoning questions.
 * Easily extensible by adding new entries to QUIZ_QUESTIONS.
 */
export const QUIZ_SETS = [
  {
    id: 'quiz-c-basics',
    skillId: 'c-programming',
    title: 'C Programming — Variables, Operators & Conditionals',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    description:
      'Test your understanding of C program structure, format specifiers, integer division, and branching logic.',
  },
  {
    id: 'quiz-c-loops-arrays',
    skillId: 'c-programming',
    title: 'C Programming — Loops, Arrays & Pointers Trace',
    difficulty: 'Intermediate',
    estimatedMinutes: 10,
    description:
      'Practice predicting C loop outputs, 0-based array indexing, and pointer address dereferencing.',
  },
  {
    id: 'quiz-python-basics',
    skillId: 'python-programming',
    title: 'Python Programming — Core Syntax, Lists & Functions',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    description:
      'Verify your grasp of Python types, indentation, slicing, dictionaries, and function return values.',
  },
  {
    id: 'quiz-logical-reasoning',
    skillId: 'logical-problem-solving',
    title: 'Logical Reasoning & Dry-Run Challenge',
    difficulty: 'Beginner',
    estimatedMinutes: 8,
    description:
      'Sharpen step-by-step tracing, modulo arithmetic, and number pattern logic before coding.',
  },
];

export const QUIZ_QUESTIONS = [
  // C Basics
  {
    id: 'q-c-1',
    quizId: 'quiz-c-basics',
    skillId: 'c-programming',
    type: 'MCQ',
    prompt: 'Which header file must be included to use printf() and scanf() in C?',
    codeSnippet: null,
    options: ['<math.h>', '<stdio.h>', '<string.h>', '<stdlib.h>'],
    correctIndex: 1,
    explanation:
      '<stdio.h> stands for Standard Input Output header and declares printf() and scanf().',
  },
  {
    id: 'q-c-2',
    quizId: 'quiz-c-basics',
    skillId: 'c-programming',
    type: 'Coding Challenge',
    prompt: 'What will the following C code print?',
    codeSnippet: `int a = 7, b = 2;\nprintf("%d", a / b);`,
    options: ['3.5', '3', '4', 'Compilation error'],
    correctIndex: 1,
    explanation:
      'Because both a and b are int variables, C performs integer division and discards the decimal part, yielding 3.',
  },
  {
    id: 'q-c-3',
    quizId: 'quiz-c-basics',
    skillId: 'c-programming',
    type: 'MCQ',
    prompt: 'In scanf("%d", &num); why do we place & before num?',
    codeSnippet: null,
    options: [
      'To multiply num by 2',
      'To pass the memory address of num so scanf can store the input there',
      'To convert float to int',
      'It is optional in C',
    ],
    correctIndex: 1,
    explanation:
      '& is the address-of operator. scanf() needs the memory location of the variable so it can write the keyboard input directly into it.',
  },
  {
    id: 'q-c-4',
    quizId: 'quiz-c-basics',
    skillId: 'c-programming',
    type: 'Coding Challenge',
    prompt: 'Predict the output of this conditional snippet:',
    codeSnippet: `int x = 15;\nif (x % 2 == 0) {\n  printf("Even");\n} else {\n  printf("Odd");\n}`,
    options: ['Even', 'Odd', '15', 'Nothing'],
    correctIndex: 1,
    explanation:
      '15 % 2 equals 1 (the remainder when 15 is divided by 2). Since 1 == 0 is false, the else branch runs and prints "Odd".',
  },
  {
    id: 'q-c-5',
    quizId: 'quiz-c-basics',
    skillId: 'c-programming',
    type: 'Coding Challenge',
    prompt: 'What happens if a switch case forgets the break statement?',
    codeSnippet: `int ch = 1;\nswitch (ch) {\n  case 1: printf("A");\n  case 2: printf("B"); break;\n}`,
    options: ['Prints only A', 'Prints AB (fall-through)', 'Prints only B', 'Syntax error'],
    correctIndex: 1,
    explanation:
      'Without break, execution falls through from case 1 into case 2, printing "AB" before hitting break.',
  },

  // C Loops & Arrays
  {
    id: 'q-c-6',
    quizId: 'quiz-c-loops-arrays',
    skillId: 'c-programming',
    type: 'Coding Challenge',
    prompt: 'How many times will "Hi" be printed?',
    codeSnippet: `for (int i = 1; i <= 4; i++) {\n  printf("Hi ");\n}`,
    options: ['3 times', '4 times', '5 times', 'Infinite times'],
    correctIndex: 1,
    explanation:
      'i starts at 1 and continues while i <= 4 (values 1, 2, 3, 4), so the loop executes 4 times.',
  },
  {
    id: 'q-c-7',
    quizId: 'quiz-c-loops-arrays',
    skillId: 'c-programming',
    type: 'Coding Challenge',
    prompt: 'What value is printed by arr[2]?',
    codeSnippet: `int arr[4] = {10, 20, 30, 40};\nprintf("%d", arr[2]);`,
    options: ['10', '20', '30', '40'],
    correctIndex: 2,
    explanation:
      'C arrays are 0-indexed: arr[0] is 10, arr[1] is 20, and arr[2] is 30.',
  },
  {
    id: 'q-c-8',
    quizId: 'quiz-c-loops-arrays',
    skillId: 'c-programming',
    type: 'MCQ',
    prompt: 'Which character automatically marks the end of a valid C string?',
    codeSnippet: null,
    options: ['\\n', '\\0', 'EOF', ';'],
    correctIndex: 1,
    explanation:
      'C strings are character arrays terminated by the null character \\0 so functions like strlen() know where the string ends.',
  },
  {
    id: 'q-c-9',
    quizId: 'quiz-c-loops-arrays',
    skillId: 'c-programming',
    type: 'Coding Challenge',
    prompt: 'What does *ptr print after running this pointer snippet?',
    codeSnippet: `int marks = 85;\nint *ptr = &marks;\n*ptr = 92;\nprintf("%d", marks);`,
    options: ['85', '92', 'Memory address of marks', 'Compiler warning'],
    correctIndex: 1,
    explanation:
      'ptr holds the address of marks, so *ptr = 92 modifies marks directly in memory. Printing marks outputs 92.',
  },

  // Python Basics
  {
    id: 'q-py-1',
    quizId: 'quiz-python-basics',
    skillId: 'python-programming',
    type: 'Coding Challenge',
    prompt: 'What is the output of this Python slice?',
    codeSnippet: `skills = ["C", "Python", "SQL", "Web"]\nprint(skills[1:3])`,
    options: [`['C', 'Python']`, `['Python', 'SQL']`, `['Python', 'SQL', 'Web']`, `['SQL', 'Web']`],
    correctIndex: 1,
    explanation:
      'Python slicing [start:stop] includes start index (1 -> "Python") and excludes stop index (3), returning ["Python", "SQL"].',
  },
  {
    id: 'q-py-2',
    quizId: 'quiz-python-basics',
    skillId: 'python-programming',
    type: 'MCQ',
    prompt: 'What does input() ALWAYS return in Python 3?',
    codeSnippet: null,
    options: ['int', 'float', 'str (string)', 'Automatically detects int or str'],
    correctIndex: 2,
    explanation:
      'input() always returns a string (str). To do arithmetic, wrap it with int(input()) or float(input()).',
  },
  {
    id: 'q-py-3',
    quizId: 'quiz-python-basics',
    skillId: 'python-programming',
    type: 'Coding Challenge',
    prompt: 'What will be printed?',
    codeSnippet: `student = {"name": "Kavya", "branch": "AI & DS"}\nprint(student.get("year", 1))`,
    options: ['None', 'KeyError', '1', 'Kavya'],
    correctIndex: 2,
    explanation:
      'dict.get(key, default) safely returns the default value (1) when "year" is not present instead of crashing with KeyError.',
  },
  {
    id: 'q-py-4',
    quizId: 'quiz-python-basics',
    skillId: 'python-programming',
    type: 'Coding Challenge',
    prompt: 'What does this loop print?',
    codeSnippet: `total = 0\nfor n in range(1, 5):\n    total += n\nprint(total)`,
    options: ['15', '10', '5', '14'],
    correctIndex: 1,
    explanation:
      'range(1, 5) generates 1, 2, 3, 4 (stopping before 5). 1 + 2 + 3 + 4 = 10.',
  },
  {
    id: 'q-py-5',
    quizId: 'quiz-python-basics',
    skillId: 'python-programming',
    type: 'MCQ',
    prompt: 'Why is "with open(\'notes.txt\', \'r\') as f:" recommended over manually calling open()?',
    codeSnippet: null,
    options: [
      'It translates Tamil text automatically',
      'It automatically closes the file even if an error happens',
      'It makes the file encrypted',
      'It deletes empty lines',
    ],
    correctIndex: 1,
    explanation:
      'The with context manager guarantees f.close() runs automatically when the block exits.',
  },

  // Logical Reasoning
  {
    id: 'q-log-1',
    quizId: 'quiz-logical-reasoning',
    skillId: 'logical-problem-solving',
    type: 'Logical Reasoning',
    prompt: 'Dry-run trace: Start with a = 4, b = 9. Execute: a = a + b; b = a - b; a = a - b. What are (a, b)?',
    codeSnippet: null,
    options: ['(4, 9)', '(9, 4)', '(13, 4)', '(9, 9)'],
    correctIndex: 1,
    explanation:
      'Step 1: a=13, b=9. Step 2: b = 13 - 9 = 4. Step 3: a = 13 - 4 = 9. This classic trick swaps a and b without a temp variable.',
  },
  {
    id: 'q-log-2',
    quizId: 'quiz-logical-reasoning',
    skillId: 'logical-problem-solving',
    type: 'Logical Reasoning',
    prompt: 'What is the next number in the sequence: 2, 6, 12, 20, 30, ...?',
    codeSnippet: null,
    options: ['36', '40', '42', '44'],
    correctIndex: 2,
    explanation:
      'Differences grow by +2 each step (+4, +6, +8, +10, so next is +12): 30 + 12 = 42. (Also n*(n+1) for n=1..6).',
  },
  {
    id: 'q-log-3',
    quizId: 'quiz-logical-reasoning',
    skillId: 'logical-problem-solving',
    type: 'Logical Reasoning',
    prompt: 'A student studies 30 minutes a day on weekdays and 45 minutes on Saturday & Sunday. Total weekly minutes?',
    codeSnippet: null,
    options: ['210 mins', '240 mins', '225 mins', '255 mins'],
    correctIndex: 1,
    explanation:
      '5 weekdays × 30 mins = 150 mins. 2 weekend days × 45 mins = 90 mins. 150 + 90 = 240 minutes.',
  },
  {
    id: 'q-log-4',
    quizId: 'quiz-logical-reasoning',
    skillId: 'logical-problem-solving',
    type: 'Logical Reasoning',
    prompt: 'If a loop doubles a number starting at 1 (1, 2, 4, 8, ...), how many steps to reach or exceed 100?',
    codeSnippet: null,
    options: ['5 steps', '6 steps', '7 steps', '10 steps'],
    correctIndex: 2,
    explanation:
      '1 -> 2 (1), 4 (2), 8 (3), 16 (4), 32 (5), 64 (6), 128 (7). This is why Binary Search takes ~log2(n) steps!',
  },
];
