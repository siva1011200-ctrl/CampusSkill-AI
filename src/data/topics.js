/**
 * Structured Learning Topics per Skill.
 * Organised into three stages: Beginner, Intermediate, Advanced Foundation.
 * C Programming includes every exact topic requested in Feature 4, and every
 * supported skill across all 8 branches has full structured topics.
 */

function createTopic({
  id,
  skillId,
  stage,
  order,
  title,
  simpleExplanation,
  learningObjectives,
  practiceTasks,
  estimatedMinutes = 30,
  recommendedResourceIds = [],
}) {
  return {
    id,
    skillId,
    stage,
    order,
    title,
    simpleExplanation,
    learningObjectives,
    practiceTasks,
    estimatedMinutes,
    recommendedResourceIds,
  };
}

export const TOPICS = [
  // =========================================================
  // 1. C PROGRAMMING (Full detailed 14-topic roadmap)
  // =========================================================
  createTopic({
    id: 'c-intro',
    skillId: 'c-programming',
    stage: 'Beginner',
    order: 1,
    title: 'Introduction to C',
    simpleExplanation:
      'Learn why C was created, how source code is compiled into machine code, and why engineers still use C for operating systems and embedded chips.',
    learningObjectives: [
      'Understand what a compiler does (source code to executable)',
      'Write and run your very first "Hello, CampusSkill!" program',
      'Recognise common beginner compilation errors',
    ],
    practiceTasks: [
      'Install GCC / Code::Blocks or open an online C compiler and print your name and college name.',
      'Intentionally remove a semicolon to observe the compiler error message.',
    ],
    estimatedMinutes: 25,
    recommendedResourceIds: ['res-c-tutorjoes', 'res-tutorjoes-portal'],
  }),
  createTopic({
    id: 'c-structure',
    skillId: 'c-programming',
    stage: 'Beginner',
    order: 2,
    title: 'Structure of a C program',
    simpleExplanation:
      'Every C file follows a clean blueprint: preprocessor headers (#include), the main() entry function, statements ending in semicolons, and return 0.',
    learningObjectives: [
      'Explain the role of #include <stdio.h>',
      'Identify the entry point int main()',
      'Use single-line and multi-line comments cleanly',
    ],
    practiceTasks: [
      'Write a program that prints your department and current semester on 3 separate lines using \\n.',
      'Add comments explaining each line of your program.',
    ],
    estimatedMinutes: 25,
    recommendedResourceIds: ['res-c-tutorjoes'],
  }),
  createTopic({
    id: 'c-variables-datatypes',
    skillId: 'c-programming',
    stage: 'Beginner',
    order: 3,
    title: 'Variables and data types',
    simpleExplanation:
      'Variables are labelled boxes in computer memory. C requires choosing the box type—int for whole numbers, float/double for decimals, and char for single characters.',
    learningObjectives: [
      'Declare and initialise int, float, double, and char variables',
      'Apply valid variable naming rules',
      'Check memory size using sizeof()',
    ],
    practiceTasks: [
      'Store a student roll number, CGPA, and grade in appropriate variables and print them.',
      'Print the byte size of int, float, and char on your machine.',
    ],
    estimatedMinutes: 30,
    recommendedResourceIds: ['res-c-tutorjoes'],
  }),
  createTopic({
    id: 'c-io',
    skillId: 'c-programming',
    stage: 'Beginner',
    order: 4,
    title: 'Input and output',
    simpleExplanation:
      'Use printf() to display output on the screen and scanf() with format specifiers (%d, %f, %c) and the address operator (&) to read keyboard input.',
    learningObjectives: [
      'Use %d, %f, %lf, and %c format specifiers accurately',
      'Read user input safely using scanf()',
      'Format decimal precision like %.2f',
    ],
    practiceTasks: [
      'Read two integers from the user and display their sum and average.',
      'Read temperature in Celsius and display Fahrenheit up to 2 decimal places.',
    ],
    estimatedMinutes: 30,
    recommendedResourceIds: ['res-c-tutorjoes'],
  }),
  createTopic({
    id: 'c-operators',
    skillId: 'c-programming',
    stage: 'Beginner',
    order: 5,
    title: 'Operators',
    simpleExplanation:
      'Operators are symbols that tell C to perform math (+, -, *, /, %), compare values (==, >, <), or combine logic (&&, ||, !).',
    learningObjectives: [
      'Distinguish integer division from floating-point division',
      'Use modulo (%) to check even/odd or extract last digits',
      'Evaluate relational and logical expressions accurately',
    ],
    practiceTasks: [
      'Write a program that extracts the last digit of a 3-digit number using % 10.',
      'Verify whether an entered year satisfies leap-year logical conditions.',
    ],
    estimatedMinutes: 35,
    recommendedResourceIds: ['res-c-tutorjoes'],
  }),
  createTopic({
    id: 'c-conditionals',
    skillId: 'c-programming',
    stage: 'Intermediate',
    order: 6,
    title: 'Conditional statements',
    simpleExplanation:
      'Decisions in C let your program choose different paths using if, else if, else, and switch-case blocks.',
    learningObjectives: [
      'Write branching logic with if-else ladders',
      'Use switch-case with break for menu-driven programs',
      'Avoid the common = vs == assignment mistake',
    ],
    practiceTasks: [
      'Build a grade calculator (O, A+, A, B+, B, Fail) from student marks.',
      'Create a 4-operation calculator using switch-case.',
    ],
    estimatedMinutes: 35,
    recommendedResourceIds: ['res-c-tutorjoes'],
  }),
  createTopic({
    id: 'c-loops',
    skillId: 'c-programming',
    stage: 'Intermediate',
    order: 7,
    title: 'Loops',
    simpleExplanation:
      'Loops (for, while, do-while) repeat a block of code automatically until a condition becomes false, saving hundreds of manual lines.',
    learningObjectives: [
      'Choose between for, while, and do-while loops',
      'Trace loop counters step by step on paper (dry run)',
      'Use break and continue appropriately',
    ],
    practiceTasks: [
      'Print the multiplication table for any number entered by the user.',
      'Reverse a number (e.g., 1234 -> 4321) using a while loop.',
    ],
    estimatedMinutes: 45,
    recommendedResourceIds: ['res-c-tutorjoes'],
  }),
  createTopic({
    id: 'c-arrays',
    skillId: 'c-programming',
    stage: 'Intermediate',
    order: 8,
    title: 'Arrays',
    simpleExplanation:
      'An array stores multiple values of the same data type in continuous memory slots indexed from 0.',
    learningObjectives: [
      'Declare and traverse 1D arrays with a for loop',
      'Find maximum, minimum, and average in an array',
      'Understand 2D arrays as row-column tables (matrices)',
    ],
    practiceTasks: [
      'Store 5 subject marks in an array and compute total and percentage.',
      'Write a linear search to check whether a key exists in an array.',
    ],
    estimatedMinutes: 45,
    recommendedResourceIds: ['res-c-tutorjoes'],
  }),
  createTopic({
    id: 'c-strings',
    skillId: 'c-programming',
    stage: 'Intermediate',
    order: 9,
    title: 'Strings',
    simpleExplanation:
      'In C, a string is simply a character array ending with a special null terminator (\\0).',
    learningObjectives: [
      'Understand why \\0 marks the end of a C string',
      'Use strlen, strcpy, strcmp, and strcat from <string.h>',
      'Read multi-word input safely without buffer surprises',
    ],
    practiceTasks: [
      'Count vowels and consonants in an input word.',
      'Check if a string is a palindrome (e.g., madam) without using strrev.',
    ],
    estimatedMinutes: 40,
    recommendedResourceIds: ['res-c-tutorjoes'],
  }),
  createTopic({
    id: 'c-functions',
    skillId: 'c-programming',
    stage: 'Intermediate',
    order: 10,
    title: 'Functions',
    simpleExplanation:
      'Functions break large programs into reusable mini-machines that take arguments, perform a job, and return a result.',
    learningObjectives: [
      'Write function prototypes, definitions, and calls',
      'Distinguish pass-by-value from modifying external variables',
      'Understand basic recursion (a function calling itself with a base case)',
    ],
    practiceTasks: [
      'Write a function int isPrime(int n) and call it for numbers 1 to 50.',
      'Implement factorial using both a loop and recursion.',
    ],
    estimatedMinutes: 45,
    recommendedResourceIds: ['res-c-tutorjoes'],
  }),
  createTopic({
    id: 'c-pointers',
    skillId: 'c-programming',
    stage: 'Advanced Foundation',
    order: 11,
    title: 'Pointers',
    simpleExplanation:
      'A pointer is a variable that stores the memory address of another variable—unlocking fast arrays, dynamic memory, and swap functions.',
    learningObjectives: [
      'Use & (address-of) and * (dereference) operators',
      'Implement swap(int *a, int *b) using call by reference',
      'Connect array names to base pointers',
    ],
    practiceTasks: [
      'Write a swap function using pointers and verify values change in main().',
      'Traverse an integer array using a pointer increment instead of index brackets.',
    ],
    estimatedMinutes: 50,
    recommendedResourceIds: ['res-c-tutorjoes'],
  }),
  createTopic({
    id: 'c-structures',
    skillId: 'c-programming',
    stage: 'Advanced Foundation',
    order: 12,
    title: 'Structures',
    simpleExplanation:
      'struct lets you group different data types (like roll number, name, and CGPA) into a single custom student record.',
    learningObjectives: [
      'Define a struct and access members with the dot (.) operator',
      'Create an array of structures for multiple records',
      'Pass structures to functions cleanly',
    ],
    practiceTasks: [
      'Create a Student struct (id, name, marks) and print the topper among 3 students.',
    ],
    estimatedMinutes: 40,
    recommendedResourceIds: ['res-c-tutorjoes'],
  }),
  createTopic({
    id: 'c-file-handling',
    skillId: 'c-programming',
    stage: 'Advanced Foundation',
    order: 13,
    title: 'File handling',
    simpleExplanation:
      'Instead of losing data when the terminal closes, file handling (FILE *, fopen, fprintf, fscanf, fclose) saves and reads data on disk.',
    learningObjectives: [
      'Open files in read ("r"), write ("w"), and append ("a") modes',
      'Check for NULL pointer if a file fails to open',
      'Close files reliably with fclose()',
    ],
    practiceTasks: [
      'Save 3 student names and marks to a students.txt file and read them back.',
    ],
    estimatedMinutes: 40,
    recommendedResourceIds: ['res-c-tutorjoes'],
  }),
  createTopic({
    id: 'c-practical-problems',
    skillId: 'c-programming',
    stage: 'Advanced Foundation',
    order: 14,
    title: 'Practical programming problems',
    simpleExplanation:
      'Combine loops, arrays, functions, structures, and files to solve real university lab and mini-project problems.',
    learningObjectives: [
      'Break a multi-step problem statement into helper functions',
      'Test edge cases (zero, negative values, empty arrays)',
      'Write clean, indented, readable C code',
    ],
    practiceTasks: [
      'Build a console Student Attendance & Marks Mini-Manager using structs + menu switch-case.',
      'Solve 5 classic patterns and number problems (Fibonacci, Armstrong, Prime range).',
    ],
    estimatedMinutes: 60,
    recommendedResourceIds: ['res-c-tutorjoes', 'res-tutorjoes-portal'],
  }),

  // =========================================================
  // 2. PYTHON PROGRAMMING
  // =========================================================
  createTopic({
    id: 'py-intro-setup',
    skillId: 'python-programming',
    stage: 'Beginner',
    order: 1,
    title: 'Introduction & Variables in Python',
    simpleExplanation:
      'Python reads almost like plain English and detects variable types automatically without semicolons or curly braces.',
    learningObjectives: [
      'Run Python scripts and interactive REPL commands',
      'Work with int, float, str, and bool types',
      'Use print() with f-strings and input() for interaction',
    ],
    practiceTasks: [
      'Write a script asking for your name, branch, and daily study goal, then print a formatted summary.',
    ],
    estimatedMinutes: 30,
    recommendedResourceIds: ['res-py-tutorjoes', 'res-py-dsit-playlist'],
  }),
  createTopic({
    id: 'py-control-flow',
    skillId: 'python-programming',
    stage: 'Beginner',
    order: 2,
    title: 'Indentation, Conditionals & Loops',
    simpleExplanation:
      'Python uses consistent 4-space indentation to group code blocks inside if/elif/else decisions and for/while loops.',
    learningObjectives: [
      'Write clean if-elif-else decision trees',
      'Iterate sequences using for ... in range()',
      'Avoid IndentationError and off-by-one range mistakes',
    ],
    practiceTasks: [
      'Create a simple bus-pass or scholarship eligibility checker.',
      'Print FizzBuzz from 1 to 30.',
    ],
    estimatedMinutes: 35,
    recommendedResourceIds: ['res-py-tutorjoes', 'res-py-dsit-playlist'],
  }),
  createTopic({
    id: 'py-lists-tuples-sets',
    skillId: 'python-programming',
    stage: 'Intermediate',
    order: 3,
    title: 'Lists, Tuples & Dictionaries',
    simpleExplanation:
      'Store ordered collections with lists, fixed records with tuples, and ultra-fast key-value lookups with dictionaries.',
    learningObjectives: [
      'Slice, append, sort, and iterate Python lists',
      'Store structured student data in dictionaries',
      'Choose the right collection for the task',
    ],
    practiceTasks: [
      'Store 5 skills and their completion status in a dictionary and count completed ones.',
    ],
    estimatedMinutes: 45,
    recommendedResourceIds: ['res-py-tutorjoes', 'res-py-dsit-playlist'],
  }),
  createTopic({
    id: 'py-functions-modules',
    skillId: 'python-programming',
    stage: 'Intermediate',
    order: 4,
    title: 'Functions, String Methods & Modules',
    simpleExplanation:
      'Create reusable blocks with def, manipulate text easily, and import built-in modules like math and random.',
    learningObjectives: [
      'Define functions with parameters and default arguments',
      'Use string split, strip, lower, and replace',
      'Import standard library modules cleanly',
    ],
    practiceTasks: [
      'Write a password strength checker function returning Weak, Medium, or Strong.',
    ],
    estimatedMinutes: 40,
    recommendedResourceIds: ['res-py-dsit-playlist'],
  }),
  createTopic({
    id: 'py-files-oop',
    skillId: 'python-programming',
    stage: 'Advanced Foundation',
    order: 5,
    title: 'Error Handling, Files & OOP Basics',
    simpleExplanation:
      'Protect your code from crashes with try/except, read CSV/text files using with open(), and model real-world entities using classes.',
    learningObjectives: [
      'Handle invalid user input safely with try/except',
      'Read and write text files using context managers',
      'Create a basic class with __init__ and methods',
    ],
    practiceTasks: [
      'Build a tiny command-line study log saver that appends daily minutes to a text file.',
    ],
    estimatedMinutes: 50,
    recommendedResourceIds: ['res-py-tutorjoes', 'res-dsit-portal'],
  }),

  // =========================================================
  // 3. C & PYTHON DUAL FOUNDATION (IT & CYBER)
  // =========================================================
  createTopic({
    id: 'cp-c-core',
    skillId: 'c-python-programming',
    stage: 'Beginner',
    order: 1,
    title: 'C Essentials: Types, Loops & Functions',
    simpleExplanation:
      'Build memory-level intuition with C syntax, conditionals, loops, and functions.',
    learningObjectives: [
      'Compile and run C programs using stdio.h',
      'Trace arrays and pointers conceptually',
    ],
    practiceTasks: ['Write a C program to sum an array of 5 port numbers.'],
    estimatedMinutes: 40,
    recommendedResourceIds: ['res-c-tutorjoes'],
  }),
  createTopic({
    id: 'cp-python-core',
    skillId: 'c-python-programming',
    stage: 'Intermediate',
    order: 2,
    title: 'Python Scripting: Lists, Dicts & Strings',
    simpleExplanation:
      'Use Python to parse logs, manipulate text, and automate repetitive tasks quickly.',
    learningObjectives: [
      'Parse structured text lines with split() and dictionaries',
      'Write clean reusable Python helper functions',
    ],
    practiceTasks: ['Write a Python script that counts how many times "ERROR" appears in a sample log list.'],
    estimatedMinutes: 40,
    recommendedResourceIds: ['res-py-tutorjoes', 'res-py-dsit-playlist'],
  }),
  createTopic({
    id: 'cp-automation-bridge',
    skillId: 'c-python-programming',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'File Parsing & Safe Input Validation',
    simpleExplanation:
      'Learn why buffer overflows happen in C and how input validation in Python prevents malformed input bugs.',
    learningObjectives: [
      'Compare fixed-size C char buffers with dynamic Python strings',
      'Validate numeric and string inputs cleanly',
    ],
    practiceTasks: ['Write a safe menu input parser in Python using try/except.'],
    estimatedMinutes: 40,
    recommendedResourceIds: ['res-py-dsit-playlist', 'res-c-tutorjoes'],
  }),

  // =========================================================
  // 4. DATA STRUCTURES & ALGORITHMS (CSE)
  // =========================================================
  createTopic({
    id: 'dsa-complexity',
    skillId: 'dsa',
    stage: 'Beginner',
    order: 1,
    title: 'Time Complexity & Array Searching',
    simpleExplanation:
      'Learn how to measure algorithm speed with Big-O notation and compare Linear Search vs Binary Search.',
    learningObjectives: [
      'Understand O(1), O(n), and O(log n) intuitively',
      'Implement Binary Search on a sorted array',
    ],
    practiceTasks: ['Trace Binary Search steps by hand on an 8-element sorted array.'],
    estimatedMinutes: 40,
    recommendedResourceIds: ['res-tutorjoes-portal'],
  }),
  createTopic({
    id: 'dsa-sorting-stacks',
    skillId: 'dsa',
    stage: 'Intermediate',
    order: 2,
    title: 'Sorting, Stacks & Queues',
    simpleExplanation:
      'Sort data with Bubble/Insertion Sort and model Undo buttons (Stacks - LIFO) and ticket lines (Queues - FIFO).',
    learningObjectives: [
      'Implement Stack push/pop and Queue enqueue/dequeue',
      'Solve balanced parentheses checking using a stack',
    ],
    practiceTasks: ['Write a bracket validator checking "{[()]}" vs "{[(])}".'],
    estimatedMinutes: 45,
    recommendedResourceIds: ['res-tutorjoes-portal'],
  }),
  createTopic({
    id: 'dsa-linked-trees',
    skillId: 'dsa',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Linked Lists & Recursion Trees',
    simpleExplanation:
      'Connect nodes dynamically with pointers/references and explore hierarchical tree structures.',
    learningObjectives: [
      'Traverse and insert into a singly linked list',
      'Trace preorder/inorder traversal conceptually',
    ],
    practiceTasks: ['Implement a 3-node linked list and print all node values.'],
    estimatedMinutes: 50,
    recommendedResourceIds: ['res-tutorjoes-portal'],
  }),

  // =========================================================
  // 5. SQL & DBMS
  // =========================================================
  createTopic({
    id: 'sql-tables-keys',
    skillId: 'sql-dbms',
    stage: 'Beginner',
    order: 1,
    title: 'Relational Tables, Primary & Foreign Keys',
    simpleExplanation:
      'Understand databases as connected spreadsheets where Primary Keys uniquely identify rows and Foreign Keys link tables.',
    learningObjectives: [
      'Design a Students table and a Branches table',
      'Avoid duplicate data with clean relationships',
    ],
    practiceTasks: ['Sketch columns and keys for a College Library database (Books, Students, Loans).'],
    estimatedMinutes: 30,
    recommendedResourceIds: ['res-tutorjoes-portal'],
  }),
  createTopic({
    id: 'sql-select-where',
    skillId: 'sql-dbms',
    stage: 'Intermediate',
    order: 2,
    title: 'SELECT, WHERE, ORDER BY & Filtering',
    simpleExplanation:
      'Ask questions of your database using SQL SELECT queries, filters, and sorting.',
    learningObjectives: [
      'Query specific columns and filter rows with WHERE / AND / OR',
      'Sort results using ORDER BY ASC/DESC',
    ],
    practiceTasks: ['Write a SQL query returning top 5 students from CSE ordered by CGPA descending.'],
    estimatedMinutes: 35,
    recommendedResourceIds: ['res-tutorjoes-portal'],
  }),
  createTopic({
    id: 'sql-joins-groupby',
    skillId: 'sql-dbms',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Aggregations (GROUP BY) & Table JOINs',
    simpleExplanation:
      'Combine data across tables using INNER JOIN and summarise counts or averages using GROUP BY.',
    learningObjectives: [
      'Use COUNT, SUM, AVG with GROUP BY',
      'Combine student records with branch names via INNER JOIN',
    ],
    practiceTasks: ['Write a query counting how many students are enrolled in each branch.'],
    estimatedMinutes: 45,
    recommendedResourceIds: ['res-tutorjoes-portal'],
  }),

  // =========================================================
  // 6. WEB DEVELOPMENT
  // =========================================================
  createTopic({
    id: 'web-html',
    skillId: 'web-development',
    stage: 'Beginner',
    order: 1,
    title: 'Semantic HTML5 Structure & Forms',
    simpleExplanation:
      'HTML is the skeleton of every webpage—headings, paragraphs, links, images, and input forms.',
    learningObjectives: [
      'Use semantic tags (<header>, <main>, <section>, <footer>)',
      'Create accessible labels and form inputs',
    ],
    practiceTasks: ['Build a clean single-page student bio & skill showcase in HTML.'],
    estimatedMinutes: 35,
    recommendedResourceIds: ['res-html-tutorjoes'],
  }),
  createTopic({
    id: 'web-css',
    skillId: 'web-development',
    stage: 'Intermediate',
    order: 2,
    title: 'Modern CSS, Box Model & Flexbox',
    simpleExplanation:
      'CSS styles your HTML skeleton with colors, spacing (margin/padding), and responsive Flexbox card layouts.',
    learningObjectives: [
      'Master padding, border, and margin spacing',
      'Align navigation bars and cards using Flexbox',
    ],
    practiceTasks: ['Style your student bio page with a 2-column Flexbox skill card grid.'],
    estimatedMinutes: 45,
    recommendedResourceIds: ['res-css-tutorjoes'],
  }),
  createTopic({
    id: 'web-js-dom',
    skillId: 'web-development',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'JavaScript DOM & Interactive Pages',
    simpleExplanation:
      'Use JavaScript to listen for button clicks and update page content dynamically without reloading.',
    learningObjectives: [
      'Select DOM elements and attach click event listeners',
      'Build a dynamic interactive checklist or GPA calculator',
    ],
    practiceTasks: ['Add a live "Mark Skill Done" toggle button on your bio page.'],
    estimatedMinutes: 45,
    recommendedResourceIds: ['res-tutorjoes-portal'],
  }),

  // =========================================================
  // 7. CSE TAMIL MEDIUM SPECIFIC SKILLS
  // =========================================================
  createTopic({
    id: 'cf-hardware-os',
    skillId: 'computer-fundamentals',
    stage: 'Beginner',
    order: 1,
    title: 'Hardware, CPU, RAM & Storage Basics',
    simpleExplanation:
      'Understand what happens inside a computer when you open an app—CPU executes, RAM holds active data, SSD stores files permanently.',
    learningObjectives: [
      'Differentiate RAM vs ROM/SSD storage',
      'Understand Input, Processing, and Output cycle',
    ],
    practiceTasks: ['Check your laptop or lab PC RAM and processor specs and note them down.'],
    estimatedMinutes: 25,
  }),
  createTopic({
    id: 'cf-binary-files',
    skillId: 'computer-fundamentals',
    stage: 'Intermediate',
    order: 2,
    title: 'Binary Numbers, Files & Command Prompt',
    simpleExplanation:
      'Learn why computers use 0s and 1s, how folders and file extensions work, and basic terminal navigation.',
    learningObjectives: [
      'Convert small decimal numbers (0–15) to binary',
      'Organise project folders without spaces or messy paths',
    ],
    practiceTasks: ['Convert 10, 25, and 42 into binary on paper.'],
    estimatedMinutes: 30,
  }),
  createTopic({
    id: 'cf-shortcuts-ide',
    skillId: 'computer-fundamentals',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Code Editors, Typing & Lab Workflow',
    simpleExplanation:
      'Become fast with VS Code, copy/paste shortcuts, file saving, and reading error line numbers.',
    learningObjectives: [
      'Use essential keyboard shortcuts confidently',
      'Create, save, and execute a code file inside a dedicated folder',
    ],
    practiceTasks: ['Create a "sem1-practice" folder and save 2 starter files cleanly.'],
    estimatedMinutes: 30,
  }),
  createTopic({
    id: 'lps-flowcharts',
    skillId: 'logical-problem-solving',
    stage: 'Beginner',
    order: 1,
    title: 'Algorithms & Flowcharts Before Code',
    simpleExplanation:
      'Before typing code, learn how to write step-by-step instructions in Tamil or English and draw simple decision flowcharts.',
    learningObjectives: [
      'Break a daily task (making tea, ATM withdrawal) into clear steps',
      'Use decision diamonds and process boxes',
    ],
    practiceTasks: ['Draw a flowchart for finding the largest of 3 numbers.'],
    estimatedMinutes: 30,
  }),
  createTopic({
    id: 'lps-dry-run',
    skillId: 'logical-problem-solving',
    stage: 'Intermediate',
    order: 2,
    title: 'Dry Run Tracing & Pattern Logic',
    simpleExplanation:
      'Trace variable values line-by-line in a table so you can spot logic bugs before running the computer.',
    learningObjectives: [
      'Build a trace table for loop variables i and sum',
      'Predict row-and-column star pattern shapes',
    ],
    practiceTasks: ['Trace a loop adding numbers from 1 to 5 in a notebook table.'],
    estimatedMinutes: 35,
  }),
  createTopic({
    id: 'lps-number-puzzles',
    skillId: 'logical-problem-solving',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Number Logic & Problem Decomposition',
    simpleExplanation:
      'Solve classic first-year logic puzzles: prime numbers, digit sums, GCD, and swapping values.',
    learningObjectives: [
      'Split a big problem into smaller testable sub-steps',
      'Write pseudocode independent of C or Python syntax',
    ],
    practiceTasks: ['Write pseudocode to check whether a number is an Armstrong number.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'eng-tech-vocab',
    skillId: 'english-communication',
    stage: 'Beginner',
    order: 1,
    title: 'Core Programming Vocabulary in English',
    simpleExplanation:
      'Learn 30 everyday coding words (variable, syntax, compile, execute, loop, array, debug) with clear Tamil meanings.',
    learningObjectives: [
      'Read compiler error messages without panic',
      'Map common technical terms to Tamil concepts',
    ],
    practiceTasks: ['Write a personal 15-word Tamil-English glossary in your notebook.'],
    estimatedMinutes: 25,
  }),
  createTopic({
    id: 'eng-read-docs',
    skillId: 'english-communication',
    stage: 'Intermediate',
    order: 2,
    title: 'Reading Error Messages & Short Tutorials',
    simpleExplanation:
      'Practise reading simple documentation paragraphs and breaking long sentences into small pieces.',
    learningObjectives: [
      'Identify the line number and reason inside a compiler error',
      'Summarise a short tutorial section in 2 simple sentences',
    ],
    practiceTasks: ['Explain what "expected ; before return" means in your own words.'],
    estimatedMinutes: 30,
  }),
  createTopic({
    id: 'eng-viva-speaking',
    skillId: 'english-communication',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Explaining Your Code in Lab Viva',
    simpleExplanation:
      'Practise simple, confident 3-sentence English explanations of how your program works during lab exams.',
    learningObjectives: [
      'Describe input, logic, and output clearly in 30 seconds',
      'Ask clarifying technical questions politely',
    ],
    practiceTasks: ['Record or speak aloud a 30-second explanation of an Even/Odd program.'],
    estimatedMinutes: 30,
  }),

  // =========================================================
  // 8. DATA SCIENCE & AI MATH / ANALYSIS / ML SKILLS
  // =========================================================
  createTopic({
    id: 'ms-descriptive',
    skillId: 'math-statistics',
    stage: 'Beginner',
    order: 1,
    title: 'Mean, Median, Mode & Spread',
    simpleExplanation:
      'Understand how a single average can mislead without checking median, range, and standard deviation.',
    learningObjectives: [
      'Compute mean, median, and standard deviation on small datasets',
      'Spot outliers that skew averages',
    ],
    practiceTasks: ['Calculate mean vs median for class scores [45, 50, 52, 55, 98].'],
    estimatedMinutes: 35,
    recommendedResourceIds: ['res-dsit-portal'],
  }),
  createTopic({
    id: 'ms-probability',
    skillId: 'math-statistics',
    stage: 'Intermediate',
    order: 2,
    title: 'Probability & Distributions Basics',
    simpleExplanation:
      'Learn conditional probability and why bell-shaped (normal) curves appear everywhere in data.',
    learningObjectives: [
      'Compute simple and conditional probabilities',
      'Interpret normal distribution intuition',
    ],
    practiceTasks: ['Compute the probability of drawing two consecutive passing grades from a sample list.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'ms-correlation',
    skillId: 'math-statistics',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Correlation vs Causation & Sampling',
    simpleExplanation:
      'Learn how two variables move together and why correlation does not automatically mean one causes the other.',
    learningObjectives: [
      'Interpret positive, negative, and zero correlation',
      'Avoid biased sampling in surveys',
    ],
    practiceTasks: ['List 2 real examples where variables correlate without direct causation.'],
    estimatedMinutes: 35,
  }),
  createTopic({
    id: 'ma-vectors-matrices',
    skillId: 'math-ai-ds',
    stage: 'Beginner',
    order: 1,
    title: 'Vectors, Matrices & Dot Products',
    simpleExplanation:
      'AI models store images, text, and student features as lists of numbers called vectors and grids called matrices.',
    learningObjectives: [
      'Add, scale, and take dot products of vectors',
      'Multiply 2x2 matrices step by step',
    ],
    practiceTasks: ['Compute the dot product of [2, 3, 1] and [4, 0, 5].'],
    estimatedMinutes: 40,
    recommendedResourceIds: ['res-linalg-1-dsit', 'res-linalg-2-dsit'],
  }),
  createTopic({
    id: 'ma-calculus-intuition',
    skillId: 'math-ai-ds',
    stage: 'Intermediate',
    order: 2,
    title: 'Slopes, Gradients & Optimization Intuition',
    simpleExplanation:
      'Derivatives tell an AI model which direction reduces its prediction error—like walking downhill in fog.',
    learningObjectives: [
      'Connect derivative to rate of change / slope',
      'Understand gradient descent conceptually',
    ],
    practiceTasks: ['Sketch y = x^2 and mark where the slope is negative, zero, and positive.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'ma-probability-ai',
    skillId: 'math-ai-ds',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Probability & Bayes Intuition for AI',
    simpleExplanation:
      'Understand how spam filters and recommendation engines update confidence when new evidence arrives.',
    learningObjectives: [
      'Apply conditional probability in simple word problems',
      'Interpret model confidence scores',
    ],
    practiceTasks: ['Trace a simple email spam word probability example.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'dav-numpy',
    skillId: 'data-analysis-viz',
    stage: 'Beginner',
    order: 1,
    title: 'Numerical Arrays with NumPy',
    simpleExplanation:
      'NumPy processes thousands of numbers in one vectorized operation—much faster than regular Python loops.',
    learningObjectives: [
      'Create 1D and 2D NumPy arrays',
      'Compute array mean, sum, reshape, and slicing',
    ],
    practiceTasks: ['Create a 3x3 NumPy array of marks and calculate row-wise averages.'],
    estimatedMinutes: 40,
    recommendedResourceIds: ['res-numpy-dsit', 'res-dsit-portal'],
  }),
  createTopic({
    id: 'dav-pandas',
    skillId: 'data-analysis-viz',
    stage: 'Intermediate',
    order: 2,
    title: 'Data Cleaning & Filtering with Pandas',
    simpleExplanation:
      'Pandas DataFrames let you load CSV datasets, handle missing cells, filter rows, and summarise columns.',
    learningObjectives: [
      'Load a CSV and inspect head(), info(), and describe()',
      'Filter rows and fill missing values',
    ],
    practiceTasks: ['Group a sample student CSV by branch and calculate average attendance.'],
    estimatedMinutes: 45,
    recommendedResourceIds: ['res-pandas-dsit', 'res-dsit-portal'],
  }),
  createTopic({
    id: 'dav-charts',
    skillId: 'data-analysis-viz',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Visual Storytelling with Charts',
    simpleExplanation:
      'Choose the right chart—bar charts for comparisons, line charts for trends over time, scatter plots for relationships.',
    learningObjectives: [
      'Pick appropriate chart types for a question',
      'Label axes and titles clearly without clutter',
    ],
    practiceTasks: ['Plot weekly study minutes as a bar chart and interpret the trend.'],
    estimatedMinutes: 35,
    recommendedResourceIds: ['res-dsit-portal'],
  }),
  createTopic({
    id: 'iml-types',
    skillId: 'intro-ml',
    stage: 'Beginner',
    order: 1,
    title: 'What is Machine Learning? (Supervised vs Unsupervised)',
    simpleExplanation:
      'Traditional programming writes explicit rules; Machine Learning learns patterns from labelled or unlabelled examples.',
    learningObjectives: [
      'Differentiate regression, classification, and clustering',
      'Identify features (X) and target label (y)',
    ],
    practiceTasks: ['Classify 5 everyday apps (spam filter, house price, Netflix groups) by ML type.'],
    estimatedMinutes: 35,
    recommendedResourceIds: ['res-dsit-portal'],
  }),
  createTopic({
    id: 'iml-workflow',
    skillId: 'intro-ml',
    stage: 'Intermediate',
    order: 2,
    title: 'Train/Test Split & Avoiding Overfitting',
    simpleExplanation:
      'Never evaluate a student only on memorised homework—always test an ML model on unseen test data.',
    learningObjectives: [
      'Explain why datasets are split into train and test sets',
      'Recognise overfitting vs underfitting',
    ],
    practiceTasks: ['Explain overfitting in 2 simple sentences using an exam-memorisation analogy.'],
    estimatedMinutes: 35,
  }),
  createTopic({
    id: 'iml-metrics',
    skillId: 'intro-ml',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'First Linear Model & Evaluation Metrics',
    simpleExplanation:
      'Understand accuracy, confusion matrix basics, and mean squared error for judging model quality.',
    learningObjectives: [
      'Understand when accuracy alone can be misleading',
      'Interpret a simple linear regression line',
    ],
    practiceTasks: ['Sketch a line of best fit for study hours vs quiz score.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'iaiml-landscape',
    skillId: 'intro-ai-ml',
    stage: 'Beginner',
    order: 1,
    title: 'AI vs ML vs Deep Learning',
    simpleExplanation:
      'Understand how Artificial Intelligence is the broad umbrella, Machine Learning is data-driven learning, and Deep Learning uses neural layers.',
    learningObjectives: [
      'Distinguish rule-based AI from data-driven ML',
      'Identify real AI applications in healthcare, agriculture, and education',
    ],
    practiceTasks: ['Map 3 campus problems that could benefit from AI assistance.'],
    estimatedMinutes: 30,
    recommendedResourceIds: ['res-dsit-portal'],
  }),
  createTopic({
    id: 'iaiml-supervised',
    skillId: 'intro-ai-ml',
    stage: 'Intermediate',
    order: 2,
    title: 'Features, Labels & Model Training Cycle',
    simpleExplanation:
      'Walk through data collection, cleaning, training, testing, and iteration.',
    learningObjectives: [
      'Prepare clean tabular features',
      'Understand train/validation/test separation',
    ],
    practiceTasks: ['List 4 features that could predict student lab readiness.'],
    estimatedMinutes: 35,
  }),
  createTopic({
    id: 'iaiml-ethics',
    skillId: 'intro-ai-ml',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Responsible AI, Bias & Hallucinations',
    simpleExplanation:
      'Learn why AI systems inherit data bias and why human verification is essential.',
    learningObjectives: [
      'Spot biased dataset assumptions',
      'Verify AI outputs critically',
    ],
    practiceTasks: ['Write 3 guidelines for safely using AI as a study partner.'],
    estimatedMinutes: 30,
  }),
  createTopic({
    id: 'la-vectors',
    skillId: 'linear-algebra',
    stage: 'Beginner',
    order: 1,
    title: 'Vectors, Magnitude & Dot Product',
    simpleExplanation:
      'Visualise vectors as arrows with direction and length, and use dot products to measure similarity.',
    learningObjectives: [
      'Add and scale 2D/3D vectors',
      'Compute dot products and understand cosine similarity intuition',
    ],
    practiceTasks: ['Compute the angle-similarity intuition between two simple feature vectors.'],
    estimatedMinutes: 40,
    recommendedResourceIds: ['res-linalg-1-dsit'],
  }),
  createTopic({
    id: 'la-matrices',
    skillId: 'linear-algebra',
    stage: 'Intermediate',
    order: 2,
    title: 'Matrix Multiplication & Linear Transformations',
    simpleExplanation:
      'Matrices transform data vectors—rotating, scaling, or projecting features in ML pipelines.',
    learningObjectives: [
      'Check matrix dimension compatibility (m x n times n x p)',
      'Multiply matrices cleanly',
    ],
    practiceTasks: ['Multiply a 2x3 matrix by a 3x2 matrix step by step.'],
    estimatedMinutes: 45,
    recommendedResourceIds: ['res-linalg-2-dsit'],
  }),
  createTopic({
    id: 'la-eigen',
    skillId: 'linear-algebra',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Determinants, Rank & Eigenvalue Intuition',
    simpleExplanation:
      'Discover special directions (eigenvectors) that stay aligned under transformation—key to PCA dimensionality reduction.',
    learningObjectives: [
      'Compute a 2x2 determinant',
      'Understand why linearly dependent features carry redundant info',
    ],
    practiceTasks: ['Check if two given 2D vectors are linearly independent.'],
    estimatedMinutes: 45,
    recommendedResourceIds: ['res-linalg-2-dsit'],
  }),
  createTopic({
    id: 'ps-events',
    skillId: 'probability-statistics',
    stage: 'Beginner',
    order: 1,
    title: 'Sample Space, Events & Conditional Probability',
    simpleExplanation:
      'Measure uncertainty clearly using sample spaces, independent events, and conditional rules.',
    learningObjectives: [
      'Compute P(A and B) and P(A | B)',
      'Use tree diagrams for multi-step events',
    ],
    practiceTasks: ['Solve 3 conditional probability problems with coin/card examples.'],
    estimatedMinutes: 35,
  }),
  createTopic({
    id: 'ps-bayes',
    skillId: 'probability-statistics',
    stage: 'Intermediate',
    order: 2,
    title: 'Bayes Theorem & Random Variables',
    simpleExplanation:
      'Update prior beliefs smoothly whenever new test evidence arrives.',
    learningObjectives: [
      'Apply Bayes rule to medical/spam test scenarios',
      'Compute expected value of a discrete random variable',
    ],
    practiceTasks: ['Calculate posterior probability for a simple two-box marble puzzle.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'ps-distributions',
    skillId: 'probability-statistics',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Variance, Normal Distribution & Hypothesis Intuition',
    simpleExplanation:
      'Measure data spread with variance and understand p-value intuition without guesswork.',
    learningObjectives: [
      'Interpret 68-95-99.7 rule of normal curves',
      'Explain variance vs standard deviation',
    ],
    practiceTasks: ['Compare two datasets with the same mean but different variances.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'aimlf-pipeline',
    skillId: 'ai-ml-foundations',
    stage: 'Beginner',
    order: 1,
    title: 'End-to-End ML Workflow Thinking',
    simpleExplanation:
      'Follow the complete journey from raw problem framing to clean features and baseline prediction.',
    learningObjectives: [
      'Define problem type (classification vs regression)',
      'Inspect dataset quality before modelling',
    ],
    practiceTasks: ['Design a feature table for predicting campus bus delay minutes.'],
    estimatedMinutes: 35,
    recommendedResourceIds: ['res-dsit-portal'],
  }),
  createTopic({
    id: 'aimlf-models',
    skillId: 'ai-ml-foundations',
    stage: 'Intermediate',
    order: 2,
    title: 'Linear Regression, k-NN & Decision Trees',
    simpleExplanation:
      'Learn how classic beginner-friendly ML algorithms draw lines, check neighbours, or ask yes/no questions.',
    learningObjectives: [
      'Compare k-NN distance voting vs Decision Tree splits',
      'Explain bias-variance balance simply',
    ],
    practiceTasks: ['Draw a 3-question decision tree to classify pass/fail/distinction.'],
    estimatedMinutes: 45,
  }),
  createTopic({
    id: 'aimlf-eval',
    skillId: 'ai-ml-foundations',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Precision, Recall & Mini-Project Blueprint',
    simpleExplanation:
      'Evaluate classifiers accurately using precision, recall, and F1 score on imbalanced classes.',
    learningObjectives: [
      'Compute precision and recall from a 2x2 confusion matrix',
      'Plan a clean Python + Pandas + scikit-learn beginner project',
    ],
    practiceTasks: ['Compute precision and recall given TP=18, FP=2, FN=5, TN=75.'],
    estimatedMinutes: 45,
  }),

  // =========================================================
  // 9. IT, ECE & CYBERSECURITY SKILLS
  // =========================================================
  createTopic({
    id: 'cn-osi-ip',
    skillId: 'computer-networks',
    stage: 'Beginner',
    order: 1,
    title: 'How the Internet Works: IP, MAC & OSI Layers',
    simpleExplanation:
      'Understand how data travels from your browser through routers using MAC addresses locally and IP addresses globally.',
    learningObjectives: [
      'Differentiate MAC vs IPv4 addresses',
      'Recall the 7 OSI layers and 4 TCP/IP layers',
    ],
    practiceTasks: ['Find your local IP address using ipconfig/ifconfig and identify private vs public IP ranges.'],
    estimatedMinutes: 35,
  }),
  createTopic({
    id: 'cn-tcp-dns',
    skillId: 'computer-networks',
    stage: 'Intermediate',
    order: 2,
    title: 'TCP vs UDP, DNS & HTTP/HTTPS',
    simpleExplanation:
      'See how DNS translates domain names to IPs and why TCP guarantees delivery while UDP prioritises speed.',
    learningObjectives: [
      'Explain the 3-way TCP handshake',
      'Know common ports: HTTP (80), HTTPS (443), SSH (22), DNS (53)',
    ],
    practiceTasks: ['Trace what happens in 5 steps when you type https://www.tutorjoes.in/ in a browser.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'cn-diagnostics',
    skillId: 'computer-networks',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Subnets & Basic Network Diagnostics',
    simpleExplanation:
      'Use ping, tracert/traceroute, and nslookup responsibly to check connectivity and latency.',
    learningObjectives: [
      'Interpret ping latency and packet loss',
      'Understand basic /24 subnet mask meaning',
    ],
    practiceTasks: ['Run nslookup on a public educational site and inspect the returned IP.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'os-concepts',
    skillId: 'os-linux',
    stage: 'Beginner',
    order: 1,
    title: 'OS Concepts: Processes, Threads & Memory',
    simpleExplanation:
      'An operating system manages CPU time, RAM allocation, and files so multiple programs run smoothly together.',
    learningObjectives: [
      'Distinguish a program on disk from a running process',
      'Understand basic CPU scheduling intuition',
    ],
    practiceTasks: ['Inspect active processes in Task Manager or ps and note top memory consumers.'],
    estimatedMinutes: 30,
  }),
  createTopic({
    id: 'os-linux-cli',
    skillId: 'os-linux',
    stage: 'Intermediate',
    order: 2,
    title: 'Essential Linux Terminal Commands',
    simpleExplanation:
      'Navigate directories and inspect files quickly with pwd, ls, cd, mkdir, cp, mv, cat, and grep.',
    learningObjectives: [
      'Create, move, and search text files in a Linux shell',
      'Use pipes (|) to chain commands cleanly',
    ],
    practiceTasks: ['Write down a 5-command Linux sequence to create a folder, create a file, and search a word inside it.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'os-permissions',
    skillId: 'os-linux',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Linux File Permissions & Basic Shell Scripts',
    simpleExplanation:
      'Control who can Read (r), Write (w), or Execute (x) files using chmod and automate tasks with a .sh script.',
    learningObjectives: [
      'Decode rwxr-xr-- permission strings (754)',
      'Write a simple 5-line bash script',
    ],
    practiceTasks: ['Translate chmod 750 script.sh into user, group, and others permissions.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'be-ohms-law',
    skillId: 'basic-electronics',
    stage: 'Beginner',
    order: 1,
    title: 'Voltage, Current, Resistance & Ohm’s Law',
    simpleExplanation:
      'Think of voltage as water pressure, current as water flow, and resistance as pipe narrowness (V = I × R).',
    learningObjectives: [
      'Calculate V, I, or R using Ohm’s Law',
      'Read resistor colour bands accurately',
    ],
    practiceTasks: ['Calculate the resistor needed for a 2V 10mA LED powered by a 5V supply.'],
    estimatedMinutes: 35,
  }),
  createTopic({
    id: 'be-series-parallel',
    skillId: 'basic-electronics',
    stage: 'Intermediate',
    order: 2,
    title: 'Series & Parallel Circuits + Kirchhoff Laws',
    simpleExplanation:
      'Predict how current splits in parallel paths and how voltage divides across series components.',
    learningObjectives: [
      'Compute equivalent resistance in series and parallel',
      'Apply KVL and KCL on simple 2-loop circuits',
    ],
    practiceTasks: ['Find equivalent resistance of 100Ω and 100Ω in parallel.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'be-diodes-transistors',
    skillId: 'basic-electronics',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Capacitors, Diodes & Transistor Switching',
    simpleExplanation:
      'Learn how diodes act as one-way current valves and transistors act as electronic switches.',
    learningObjectives: [
      'Understand forward vs reverse bias in a PN diode',
      'See how transistors amplify or switch small signals',
    ],
    practiceTasks: ['Sketch a half-wave rectifier circuit with a diode and load resistor.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'de-number-systems',
    skillId: 'digital-electronics',
    stage: 'Beginner',
    order: 1,
    title: 'Binary, Octal & Hexadecimal Systems',
    simpleExplanation:
      'Digital hardware represents everything with 0 (LOW) and 1 (HIGH); hex makes long binary strings compact.',
    learningObjectives: [
      'Convert between Binary, Decimal, and Hexadecimal',
      'Represent negative numbers using 2’s complement',
    ],
    practiceTasks: ['Convert decimal 255 to binary and hexadecimal.'],
    estimatedMinutes: 35,
  }),
  createTopic({
    id: 'de-gates-boolean',
    skillId: 'digital-electronics',
    stage: 'Intermediate',
    order: 2,
    title: 'Logic Gates & Boolean Algebra',
    simpleExplanation:
      'AND, OR, NOT, NAND, NOR, and XOR gates combine 0s and 1s to build every digital processor.',
    learningObjectives: [
      'Write truth tables for all 7 standard gates',
      'Simplify simple expressions using De Morgan’s laws',
    ],
    practiceTasks: ['Build the truth table for Half Adder (Sum = A XOR B, Carry = A AND B).'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'de-flipflops',
    skillId: 'digital-electronics',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Multiplexers & Sequential Flip-Flops',
    simpleExplanation:
      'Combinational circuits react immediately; sequential circuits like SR and D flip-flops remember 1 bit of state.',
    learningObjectives: [
      'Distinguish combinational vs sequential logic',
      'Trace a D flip-flop on rising clock edge',
    ],
    practiceTasks: ['Explain how a 4:1 multiplexer selects one of four inputs using 2 select lines.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'em-matrices',
    skillId: 'engineering-math',
    stage: 'Beginner',
    order: 1,
    title: 'Matrices, Determinants & Linear Systems',
    simpleExplanation:
      'Solve multi-loop circuit equations systematically using matrices and Cramer’s / Gaussian elimination methods.',
    learningObjectives: [
      'Find matrix inverses and determinants',
      'Solve 3-variable linear equations cleanly',
    ],
    practiceTasks: ['Solve a 2x2 linear system arising from two circuit loops.'],
    estimatedMinutes: 40,
    recommendedResourceIds: ['res-linalg-1-dsit', 'res-linalg-2-dsit'],
  }),
  createTopic({
    id: 'em-calculus',
    skillId: 'engineering-math',
    stage: 'Intermediate',
    order: 2,
    title: 'Differential & Integral Calculus Basics',
    simpleExplanation:
      'Capacitor and inductor equations rely on rates of change (derivatives) and accumulation (integrals).',
    learningObjectives: [
      'Differentiate standard polynomial, exponential, and trig functions',
      'Evaluate definite integrals for area/energy problems',
    ],
    practiceTasks: ['Differentiate v(t) = 5 * sin(2t) and evaluate at t = 0.'],
    estimatedMinutes: 45,
  }),
  createTopic({
    id: 'em-complex',
    skillId: 'engineering-math',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Complex Numbers & Phasor Intuition',
    simpleExplanation:
      'AC signals have both amplitude and phase angle, making complex numbers (a + jb) essential in ECE.',
    learningObjectives: [
      'Convert between rectangular (a + jb) and polar (r ∠ θ) forms',
      'Add and multiply complex impedances',
    ],
    practiceTasks: ['Convert 3 + j4 into polar magnitude and angle.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'piot-python',
    skillId: 'python-iot',
    stage: 'Beginner',
    order: 1,
    title: 'Python Basics for Hardware & Sensors',
    simpleExplanation:
      'Use Python variables, loops, and functions to read and process simulated sensor readings.',
    learningObjectives: [
      'Write clean Python loops and threshold checks',
      'Format timestamped sensor readings',
    ],
    practiceTasks: ['Write a Python loop checking a list of temperature readings and flagging > 35°C.'],
    estimatedMinutes: 35,
    recommendedResourceIds: ['res-py-tutorjoes'],
  }),
  createTopic({
    id: 'piot-sensors',
    skillId: 'python-iot',
    stage: 'Intermediate',
    order: 2,
    title: 'IoT Architecture: Sensors, Actuators & Microcontrollers',
    simpleExplanation:
      'Understand how an ESP32/Raspberry Pi reads physical sensors (DHT11, ultrasonic) and triggers relays or alerts.',
    learningObjectives: [
      'Differentiate analog vs digital sensor pins',
      'Describe the Sense -> Process -> Transmit -> Actuate flow',
    ],
    practiceTasks: ['Sketch an automated smart-classroom fan controller block diagram.'],
    estimatedMinutes: 35,
  }),
  createTopic({
    id: 'piot-protocols',
    skillId: 'python-iot',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'JSON Payloads, HTTP & MQTT Intuition',
    simpleExplanation:
      'IoT devices send lightweight JSON messages over HTTP or MQTT publish/subscribe brokers to cloud dashboards.',
    learningObjectives: [
      'Read and construct JSON sensor payloads in Python',
      'Compare MQTT pub/sub with HTTP request/response',
    ],
    practiceTasks: ['Write a Python dictionary representing a smart-agriculture JSON payload.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'csf-cia-triad',
    skillId: 'cybersecurity-fundamentals',
    stage: 'Beginner',
    order: 1,
    title: 'CIA Triad, Ethics & Threat Mindset',
    simpleExplanation:
      'Security rests on Confidentiality, Integrity, and Availability—practised strictly with legal and ethical authorization.',
    learningObjectives: [
      'Classify security incidents under Confidentiality, Integrity, or Availability',
      'Understand ethical boundaries and responsible disclosure',
    ],
    practiceTasks: ['Classify 3 scenarios (ransomware, data leak, tampered marks) into C, I, or A.'],
    estimatedMinutes: 30,
  }),
  createTopic({
    id: 'csf-auth-crypto',
    skillId: 'cybersecurity-fundamentals',
    stage: 'Intermediate',
    order: 2,
    title: 'Authentication, Hashing vs Encryption',
    simpleExplanation:
      'Hashing is one-way verification (used for passwords); encryption is two-way scrambling using a secret key.',
    learningObjectives: [
      'Explain why systems store password hashes instead of plaintext',
      'Differentiate symmetric vs asymmetric (public-key) encryption',
    ],
    practiceTasks: ['Explain why HTTPS uses asymmetric keys to exchange a fast symmetric session key.'],
    estimatedMinutes: 40,
  }),
  createTopic({
    id: 'csf-web-threats',
    skillId: 'cybersecurity-fundamentals',
    stage: 'Advanced Foundation',
    order: 3,
    title: 'Common Vulnerabilities: Phishing, SQLi & XSS Awareness',
    simpleExplanation:
      'Understand how unvalidated inputs cause SQL Injection or Cross-Site Scripting, and how parameterized queries stop them.',
    learningObjectives: [
      'Spot phishing red flags in URLs and emails',
      'Explain conceptually how input validation & parameterized queries prevent SQLi',
    ],
    practiceTasks: ['Review 3 sample login queries and identify why string concatenation is unsafe.'],
    estimatedMinutes: 45,
  }),
];

export function getTopicsForSkill(skillId) {
  return TOPICS.filter((t) => t.skillId === skillId).sort((a, b) => a.order - b.order);
}

export function getTopicById(topicId) {
  return TOPICS.find((t) => t.id === topicId) || null;
}
