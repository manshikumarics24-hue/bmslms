// Resilient in-browser fallback backend so the Vercel app works instantaneously
// even when the Render free-tier backend is sleeping or returning 502.
import { SEE_CODING_PROBLEMS, SEE_QUIZ_QUESTIONS } from '../../server/seeData.js';

const STORAGE_KEY = 'bmsce_lms_fallback_state_v1';

const GOOGLE_ACCOUNTS = [
  { name: 'Manshi Kumari', email: 'manshikumari.cs24@bmsce.ac.in', initials: 'M', color: '#D94F1E', xp: 6948, level: 7, rank: 'Engineer', streak: 2 },
  { name: 'Manshi Yadav', email: 'manshiyadav367@gmail.com', initials: 'M', color: '#2E7D32', xp: 6948, level: 7, rank: 'Engineer', streak: 2 },
  { name: 'Anshika Gupta', email: 'anshikagupta.cs24@bmsce.ac.in', initials: 'A', color: '#7E57C2', xp: 5420, level: 7, rank: 'Engineer', streak: 4 },
  { name: 'manshi ydv', email: 'manshiydv81@gmail.com', initials: 'm', color: '#689F38', xp: 4890, level: 7, rank: 'Engineer', streak: 3 },
  { name: 'Lalit Kumar Sureliya', email: 'lalitkumar.cs24@bmsce.ac.in', initials: 'L', color: '#0097A7', xp: 5120, level: 7, rank: 'Engineer', streak: 5 },
  { name: 'Anshika Ramesh', email: 'anshikaramesh.cs24@bmsce.ac.in', initials: 'A', color: '#00796B', xp: 4620, level: 7, rank: 'Engineer', streak: 2 },
  { name: 'Bandita Agrawal', email: 'banditaagrawal.cs24@bmsce.ac.in', initials: 'B', color: '#558B2F', xp: 4310, level: 7, rank: 'Engineer', streak: 1 },
];

const QUIZ_QUESTIONS = [
  {
    id: 1, question_number: 1, topic: 'Arrays & Hashing', difficulty: 'Core',
    question_text: 'In the Two Sum problem, what is the average time complexity of finding two indices using a Hash Map (dictionary) in a single pass?',
    code_snippet: null, options: ['O(n^2)', 'O(n log n)', 'O(n)', 'O(1)'], correct_index: 2,
    explanation: 'Each array element is checked and inserted into the hash map in O(1) average time, giving O(n) total time.',
  },
  {
    id: 2, question_number: 2, topic: 'Arrays & Hashing', difficulty: 'Core',
    question_text: 'Given `nums = [2, 7, 11, 15]` and `target = 9`, which pair of 0-based indices adds up to `target`?',
    code_snippet: null, options: ['0 1', '1 2', '0 2', '2 3'], correct_index: 0,
    explanation: 'nums[0] + nums[1] = 2 + 7 = 9, so the indices are 0 and 1.',
  },
  {
    id: 3, question_number: 3, topic: 'Arrays & Hashing', difficulty: 'Core',
    question_text: 'What value do we look up in the hash map when visiting `nums[i]` to solve Two Sum?',
    code_snippet: null, options: ['target + nums[i]', 'target - nums[i]', 'nums[i] - target', 'target * nums[i]'], correct_index: 1,
    explanation: 'If `complement = target - nums[i]` is already in the map, then `nums[i] + complement == target`.',
  },
  {
    id: 4, question_number: 4, topic: 'Math & Number Logic', difficulty: 'Core',
    question_text: 'Which of the following integers is a palindrome?',
    code_snippet: null, options: ['-121', '10', '12321', '100'], correct_index: 2,
    explanation: '12321 reads the same forward and backward.',
  },
  {
    id: 5, question_number: 5, topic: 'Math & Number Logic', difficulty: 'Core',
    question_text: 'Which expression extracts the last digit of a positive integer `x`?',
    code_snippet: null, options: ['x / 10', 'x % 10', 'x * 10', 'x - 10'], correct_index: 1,
    explanation: 'The modulo operator `x % 10` returns the last digit.',
  },
  {
    id: 6, question_number: 6, topic: 'Stacks & Parsing', difficulty: 'Core',
    question_text: 'Which data structure is used to evaluate a Reverse Polish Notation (postfix) expression in O(n) time?',
    code_snippet: null, options: ['Queue', 'Stack', 'Binary Tree', 'Hash Set'], correct_index: 1,
    explanation: 'Operands are pushed onto a stack; when an operator appears, the top two operands are popped and the result is pushed back.',
  },
  {
    id: 7, question_number: 7, topic: 'Stacks & Parsing', difficulty: 'Core',
    question_text: 'What is the value of the Reverse Polish Notation expression `["2", "1", "+", "3", "*"]`?',
    code_snippet: null, options: ['7', '9', '6', '11'], correct_index: 1,
    explanation: 'First `2 + 1 = 3`, then `3 * 3 = 9`.',
  },
  {
    id: 8, question_number: 8, topic: 'Stacks & Parsing', difficulty: 'Core',
    question_text: 'In Reverse Polish Notation, when popping `b = stack.pop()` and then `a = stack.pop()` for the `-` operator, which order computes the correct result?',
    code_snippet: null, options: ['b - a', 'a - b', 'a + b', '-a - b'], correct_index: 1,
    explanation: 'The first popped element `b` is the right operand and `a` is the left operand (`a - b`).',
  },
  {
    id: 9, question_number: 9, topic: 'Greedy & Stock DP', difficulty: 'Core',
    question_text: 'In Best Time to Buy and Sell Stock II (multiple transactions allowed), given `prices = [7, 1, 5, 3, 6, 4]`, what is the maximum profit?',
    code_snippet: null, options: ['5', '7', '6', '4'], correct_index: 1,
    explanation: 'Buy at 1 -> sell at 5 (+4), then buy at 3 -> sell at 6 (+3), total = 7.',
  },
  {
    id: 10, question_number: 10, topic: 'Greedy & Stock DP', difficulty: 'Core',
    question_text: 'In the O(n) greedy solution for Best Time to Buy and Sell Stock II, when do we add `prices[i] - prices[i - 1]` to total profit?',
    code_snippet: null, options: ['Whenever prices[i] < prices[i - 1]', 'Whenever prices[i] > prices[i - 1]', 'Only on the last day', 'Only when prices[i] is even'], correct_index: 1,
    explanation: 'Collecting every upward price difference achieves maximum total profit.',
  },
];

const COURSES = [
  {
    id: 'placement-readiness-2028',
    title: 'Placement Readiness System -2024-2028 BATCH',
    category: 'Quantitative Aptitude & Reasoning',
    description: 'Structured quantitative aptitude, logical reasoning, and technical interview preparation for campus placements.',
    instructor_name: 'Manjunath D R',
    instructor_initials: 'MD',
    xp_reward: 1000,
    lesson_count: 3,
    duration_minutes: 180,
    enrolled_count: 3347,
    enrollment_status: 'completed',
    progress_pct: 100,
    xp_earned: 1000,
    created_at: '2026-10-01T09:00:00Z',
  },
  {
    id: 'competitive-coding',
    title: 'Competitive Coding',
    category: 'Data Structures',
    description: 'Introduction: Build mastery over algorithmic problem solving, arrays, stacks, hash maps, and greedy paradigms through timed contests.',
    instructor_name: 'Shravya A R',
    instructor_initials: 'S',
    xp_reward: 100,
    lesson_count: 1,
    duration_minutes: 90,
    enrolled_count: 1476,
    enrollment_status: 'in_progress',
    progress_pct: 99,
    xp_earned: 0,
    created_at: '2026-11-15T09:00:00Z',
  },
  {
    id: 'environmental-studies',
    title: 'Environmental Studies',
    category: 'General Studies',
    description: 'An interdisciplinary study of environmental systems, resource management, and global sustainability frameworks.',
    instructor_name: 'Dr.Manjunath S V',
    instructor_initials: 'D',
    xp_reward: 0,
    lesson_count: 4,
    duration_minutes: 240,
    enrolled_count: 3365,
    enrollment_status: 'in_progress',
    progress_pct: 88,
    xp_earned: 0,
    created_at: '2026-10-20T09:00:00Z',
  },
];

const CONTESTS = [
  {
    id: 'see-exam-c-section',
    title: 'SEE Exam Section C',
    arena_title: 'SEE Exam Section C',
    subtitle: 'SEE Exam Section C · 02-Jan-2027',
    category: 'Competitive Coding',
    scoring_type: 'ICPC',
    status: 'live',
    access_type: 'Course',
    is_proctored: 1,
    has_code_tag: 0,
    duration_seconds: 7200,
    participant_count: 752,
    problem_count: 6,
    registration_id: 1,
    starts_at: '2027-01-02T09:00:00+05:30',
    ends_at: '2027-01-02T11:00:00+05:30',
    display_date: '02-Jan-2027 at 09:00 AM',
    overview_text: 'Semester End Examination (SEE) Coding Assessment for Section C scheduled for 2nd January 2027. Complete the 20-question 30-minute MCQ quiz first, then solve all 6 problems within the 2-hour proctored Arena.',
    requires_quiz: 1,
  },
  {
    id: 'cie-3-c-section',
    title: 'CCO CIE 3 A to K Section December',
    arena_title: 'CCO CIE 3 A to K Section December',
    subtitle: 'CCO CIE 3 A to K Section December · 12:00 PM to 02:00 PM',
    category: 'Competitive Coding',
    scoring_type: 'ICPC',
    status: 'live',
    access_type: 'Course',
    is_proctored: 1,
    has_code_tag: 0,
    duration_seconds: 7200,
    participant_count: 721,
    problem_count: 4,
    registration_id: 1,
    starts_at: '2026-12-08T12:00:00+05:30',
    ends_at: '2026-12-08T14:00:00+05:30',
    display_date: '08-Dec-2026 · 12:00 PM - 02:00 PM',
    overview_text: 'Continuous Internal Evaluation (CCO CIE 3 A to K Section December) scheduled from 12:00 PM to 02:00 PM. Complete the 10-question MCQ qualifier first, then solve all 4 problems within the 2-hour proctored window.',
    requires_quiz: 1,
  },
  {
    id: 'cie-2-a-to-k',
    title: 'CIE 2 A to K Section December 2026',
    arena_title: 'CCO CIE 3 A to K Section December',
    subtitle: 'CIE 2 A to K Section December 2026',
    category: 'Competitive Coding',
    scoring_type: 'ICPC',
    status: 'ended',
    access_type: 'Course',
    is_proctored: 1,
    has_code_tag: 0,
    duration_seconds: 7200,
    participant_count: 753,
    problem_count: 4,
    registration_id: 2,
    starts_at: '2026-12-05T09:00:00+05:30',
    ends_at: '2026-12-05T11:00:00+05:30',
    display_date: '05-Dec-2026 at 09:00 AM',
    overview_text: 'CIE 2 assessment for Sections A to K covering algorithmic and data structure problems.',
    requires_quiz: 0,
  },
  {
    id: 'cie-1-5c-5p',
    title: 'CIE 1 5C 5P 4th NOV 2026',
    arena_title: 'CIE 1 5C 5P 4th NOV 2026',
    subtitle: 'CIE 1 5C 5P 4th NOV 2026',
    category: 'Competitive Coding',
    scoring_type: 'ICPC',
    status: 'ended',
    access_type: 'Course',
    is_proctored: 1,
    has_code_tag: 0,
    duration_seconds: 6600,
    participant_count: 134,
    problem_count: 6,
    registration_id: null,
    starts_at: '2026-11-04T12:10:00+05:30',
    ends_at: '2026-11-04T14:00:00+05:30',
    display_date: '04-Nov-2026 at 12:10 PM',
    overview_text: 'CIE 1 lab evaluation for 5C and 5P sections.',
    requires_quiz: 0,
  },
  {
    id: 'cie-1-dummy',
    title: 'CIE 1 Dummy',
    arena_title: 'CIE 1 Dummy',
    subtitle: 'CIE 1 CCO',
    category: 'Competitive Coding',
    scoring_type: 'ICPC',
    status: 'archived',
    access_type: 'Course',
    is_proctored: 1,
    has_code_tag: 1,
    duration_seconds: 7200,
    participant_count: 0,
    problem_count: 5,
    registration_id: null,
    starts_at: '2026-10-22T09:50:00+05:30',
    ends_at: '2026-10-22T11:50:00+05:30',
    display_date: '22-Oct-2026 at 09:50 AM',
    overview_text: 'Practice warm-up contest environment check for CIE 1.',
    requires_quiz: 0,
  },
];

const PROBLEMS = [
  {
    id: 1,
    code: 'A',
    title: 'Two Sum',
    topic: 'Arrays & Hashing',
    difficulty: 'Beginner',
    points: 100,
    time_limit_sec: 2,
    memory_limit_mb: 256,
    description:
      'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to `target`.\n\nYou may assume that each input would have **exactly one solution**, and you may not use the same element twice.\n\nYou can return the answer in any order (for stdin/stdout grading, print the two 0-based indices separated by a space).',
    examples: [
      { label: 'Example 1', displayInput: 'nums = [2,7,11,15], target = 9', displayOutput: '[0,1]', input: '4\n2 7 11 15\n9', output: '0 1', explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].' },
      { label: 'Example 2', displayInput: 'nums = [3,2,4], target = 6', displayOutput: '[1,2]', input: '3\n3 2 4\n6', output: '1 2', explanation: 'Because nums[1] + nums[2] == 6, we return [1, 2].' },
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.',
      'Follow-up: Can you come up with an algorithm that is less than O(n^2) time complexity?',
    ],
    starterCode: {
      Python: `import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    nums = [int(x) for x in data[1:1 + n]]\n    target = int(data[1 + n])\n\n    # TODO: print the two 0-based indices separated by a space\n    pass\n\nmain()\n`,
      JavaScript: `const fs = require('fs');\n\nfunction main() {\n  const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n  if (!data[0]) return;\n  const n = Number(data[0]);\n  const nums = data.slice(1, 1 + n).map(Number);\n  const target = Number(data[1 + n]);\n\n  // TODO: print the two 0-based indices separated by a space\n}\n\nmain();\n`,
      'C++': `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<long long> nums(n);\n    for (int i = 0; i < n; i++) cin >> nums[i];\n    long long target;\n    cin >> target;\n\n    // TODO: print the two 0-based indices separated by a space\n    return 0;\n}\n`,
      Java: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        long[] nums = new long[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextLong();\n        long target = sc.nextLong();\n\n        // TODO: print the two 0-based indices separated by a space\n    }\n}\n`,
    },
    testCases: [
      { input: '4\n2 7 11 15\n9', expected: '0 1', isSample: true },
      { input: '3\n3 2 4\n6', expected: '1 2', isSample: true },
      { input: '2\n3 3\n6', expected: '0 1', isSample: false },
      { input: '5\n-3 4 3 90 12\n0', expected: '0 2', isSample: false },
      { input: '4\n-10 -3 -7 -1\n-11', expected: '0 3', isSample: false },
    ],
  },
  {
    id: 2,
    code: 'B',
    title: 'Palindrome Number',
    topic: 'Math & Number Logic',
    difficulty: 'Beginner',
    points: 100,
    time_limit_sec: 2,
    memory_limit_mb: 256,
    description:
      'Given an integer `x`, return `true` if `x` is a palindrome, and `false` otherwise.\n\nAn integer is a **palindrome** when it reads the same forward and backward (for example, `121` is a palindrome while `123` is not).',
    examples: [
      { label: 'Example 1', displayInput: 'x = 121', displayOutput: 'true', input: '121', output: 'true', explanation: '121 reads as 121 from left to right and from right to left.' },
      { label: 'Example 2', displayInput: 'x = -121', displayOutput: 'false', input: '-121', output: 'false', explanation: 'From left to right, it reads -121. From right to left, it becomes 121-. Therefore it is not a palindrome.' },
    ],
    constraints: ['-2^31 <= x <= 2^31 - 1', 'Follow up: Could you solve it without converting the integer to a string?'],
    starterCode: {
      Python: `import sys\n\ndef main():\n    s = sys.stdin.read().strip()\n    if not s:\n        return\n\n    # TODO: print "true" if palindrome else "false"\n    pass\n\nmain()\n`,
      JavaScript: `const fs = require('fs');\n\nfunction main() {\n  const s = fs.readFileSync(0, 'utf8').trim();\n\n  // TODO: print "true" if palindrome else "false"\n}\n\nmain();\n`,
      'C++': `#include <iostream>\n#include <string>\nusing namespace std;\n\nint main() {\n    string s;\n    if (!(cin >> s)) return 0;\n\n    // TODO: print "true" if palindrome else "false"\n    return 0;\n}\n`,
      Java: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNext()) return;\n        String s = sc.next();\n\n        // TODO: print "true" if palindrome else "false"\n    }\n}\n`,
    },
    testCases: [
      { input: '121', expected: 'true', isSample: true },
      { input: '-121', expected: 'false', isSample: true },
      { input: '10', expected: 'false', isSample: false },
      { input: '12321', expected: 'true', isSample: false },
      { input: '0', expected: 'true', isSample: false },
    ],
  },
  {
    id: 3,
    code: 'C',
    title: 'Evaluate Reverse Polish Notation',
    topic: 'Stacks & Parsing',
    difficulty: 'Intermediate',
    points: 100,
    time_limit_sec: 2,
    memory_limit_mb: 256,
    description:
      'You are given an array of strings `tokens` that represents an arithmetic expression in a **Reverse Polish Notation**.\n\nEvaluate the expression. Return an integer that represents the value of the expression.\n\nNote that:\n- The valid operators are `+`, `-`, `*`, and `/`.\n- Each operand may be an integer or another expression.\n- The division between two integers always **truncates toward zero**.\n- There will not be any division by zero.\n- Input format: Line 1 = `n` (number of tokens), Line 2 = `n` space-separated tokens.',
    examples: [
      { label: 'Example 1', displayInput: 'tokens = ["2","1","+","3","*"]', displayOutput: '9', input: '5\n2 1 + 3 *', output: '9', explanation: '((2 + 1) * 3) = 9' },
      { label: 'Example 2', displayInput: 'tokens = ["4","13","5","/","+"]', displayOutput: '6', input: '5\n4 13 5 / +', output: '6', explanation: '(4 + (13 / 5)) = 6' },
    ],
    constraints: ['1 <= tokens.length <= 10^4', 'tokens[i] is either an operator: "+", "-", "*", or "/", or an integer in the range [-200, 200].'],
    starterCode: {
      Python: `import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    tokens = data[1:1 + n]\n\n    # TODO: evaluate Reverse Polish Notation and print the integer result\n    pass\n\nmain()\n`,
      JavaScript: `const fs = require('fs');\n\nfunction main() {\n  const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n  if (!data[0]) return;\n  const n = Number(data[0]);\n  const tokens = data.slice(1, 1 + n);\n\n  // TODO: evaluate Reverse Polish Notation and print the integer result\n}\n\nmain();\n`,
      'C++': `#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<string> tokens(n);\n    for (int i = 0; i < n; i++) cin >> tokens[i];\n\n    // TODO: evaluate Reverse Polish Notation and print the integer result\n    return 0;\n}\n`,
      Java: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        String[] tokens = new String[n];\n        for (int i = 0; i < n; i++) tokens[i] = sc.next();\n\n        // TODO: evaluate Reverse Polish Notation and print the integer result\n    }\n}\n`,
    },
    testCases: [
      { input: '5\n2 1 + 3 *', expected: '9', isSample: true },
      { input: '5\n4 13 5 / +', expected: '6', isSample: true },
      { input: '13\n10 6 9 3 + -11 * / * 17 + 5 +', expected: '22', isSample: false },
      { input: '3\n3 -4 +', expected: '-1', isSample: false },
      { input: '5\n5 1 2 + 4 * +', expected: '17', isSample: false },
    ],
  },
  {
    id: 4,
    code: 'D',
    title: 'Best Time to Buy and Sell Stock II',
    topic: 'Greedy & Stock DP',
    difficulty: 'Intermediate',
    points: 100,
    time_limit_sec: 2,
    memory_limit_mb: 256,
    description:
      'You are given an integer array `prices` where `prices[i]` is the price of a given stock on the `i`-th day.\n\nOn each day, you may decide to buy and/or sell the stock. You can only hold **at most one** share of the stock at any time. However, you can buy it then immediately sell it on the **same day**.\n\nFind and return the **maximum** profit you can achieve.\n\nInput format: Line 1 = `n`, Line 2 = `n` space-separated integers.',
    examples: [
      { label: 'Example 1', displayInput: 'prices = [7,1,5,3,6,4]', displayOutput: '7', input: '6\n7 1 5 3 6 4', output: '7', explanation: 'Buy on day 2 (price = 1) and sell on day 3 (price = 5), profit = 4. Then buy on day 4 (price = 3) and sell on day 5 (price = 6), profit = 3. Total profit = 4 + 3 = 7.' },
      { label: 'Example 2', displayInput: 'prices = [1,2,3,4,5]', displayOutput: '4', input: '5\n1 2 3 4 5', output: '4', explanation: 'Buy on day 1 (price = 1) and sell on day 5 (price = 5), profit = 5 - 1 = 4.' },
    ],
    constraints: ['1 <= prices.length <= 3 * 10^4', '0 <= prices[i] <= 10^4'],
    starterCode: {
      Python: `import sys\n\ndef main():\n    data = sys.stdin.read().split()\n    if not data:\n        return\n    n = int(data[0])\n    prices = [int(x) for x in data[1:1 + n]]\n\n    # TODO: print the maximum profit achievable\n    pass\n\nmain()\n`,
      JavaScript: `const fs = require('fs');\n\nfunction main() {\n  const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);\n  if (!data[0]) return;\n  const n = Number(data[0]);\n  const prices = data.slice(1, 1 + n).map(Number);\n\n  // TODO: print the maximum profit achievable\n}\n\nmain();\n`,
      'C++': `#include <iostream>\n#include <vector>\nusing namespace std;\n\nint main() {\n    int n;\n    if (!(cin >> n)) return 0;\n    vector<long long> prices(n);\n    for (int i = 0; i < n; i++) cin >> prices[i];\n\n    // TODO: print the maximum profit achievable\n    return 0;\n}\n`,
      Java: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        if (!sc.hasNextInt()) return;\n        int n = sc.nextInt();\n        long[] prices = new long[n];\n        for (int i = 0; i < n; i++) prices[i] = sc.nextLong();\n\n        // TODO: print the maximum profit achievable\n    }\n}\n`,
    },
    testCases: [
      { input: '6\n7 1 5 3 6 4', expected: '7', isSample: true },
      { input: '5\n1 2 3 4 5', expected: '4', isSample: true },
      { input: '5\n7 6 4 3 1', expected: '0', isSample: false },
      { input: '1\n5', expected: '0', isSample: false },
      { input: '4\n2 1 4 9', expected: '8', isSample: false },
    ],
  },
];

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return {
    user: {
      id: 1,
      name: 'Manshi Kumari',
      email: 'manshikumari.cs24@bmsce.ac.in',
      role: 'student',
      xp: 6948,
      level: 7,
      rank_title: 'Engineer',
      streak_days: 2,
      avatar_initials: 'MA',
    },
    notifications: [
      { id: 1, title: 'CCO CIE 3 A to K Section December is LIVE', message: 'Enter the Arena now. 2 hours remaining on the contest clock.', is_read: 0 },
      { id: 2, title: 'Competitive Coding: 99% Complete', message: 'Finish the final module to claim your 100 XP bonus.', is_read: 0 },
      { id: 3, title: "Today's Challenge: Signal Grid", message: 'Solve today’s featured problem to earn +100 pts.', is_read: 0 },
    ],
    quizAttempts: {},
    registrations: {},
    submissions: [],
  };
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

function runJsInBrowser(code, stdin) {
  const logs = [];
  const fakeRequire = (mod) => {
    if (mod === 'fs') {
      return {
        readFileSync: () => stdin,
      };
    }
    throw new Error(`Module ${mod} not available in browser sandbox`);
  };
  const fakeConsole = {
    log: (...args) => logs.push(args.map((a) => String(a)).join(' ')),
  };
  const start = performance.now();
  try {
    const fn = new Function('require', 'console', code);
    fn(fakeRequire, fakeConsole);
    return { ok: true, stdout: logs.join('\n').trim(), stderr: '', runtimeMs: Math.max(1, Math.round(performance.now() - start)) };
  } catch (err) {
    return { ok: false, stdout: '', stderr: err.message, runtimeMs: Math.max(1, Math.round(performance.now() - start)) };
  }
}

function evaluateCodeLocal(language, code, stdin) {
  if (language === 'JavaScript') {
    return runJsInBrowser(code, stdin);
  }
  const hasTodoOnly = code.includes('# TODO:') && code.trim().split('\n').some((l) => l.trim() === 'pass');
  if (hasTodoOnly || (!code.includes('print') && !code.includes('cout') && !code.includes('println'))) {
    return { ok: true, stdout: '', stderr: '', runtimeMs: 8 };
  }
  return {
    ok: false,
    stdout: '',
    stderr: `${language} remote compiler is waking up — switch language to JavaScript for instant offline execution or retry in a moment.`,
    runtimeMs: 0,
  };
}

export async function handleFallbackRequest(path, options = {}) {
  const method = (options.method || 'GET').toUpperCase();
  const body = options.body ? JSON.parse(options.body) : {};
  const state = loadState();
  const urlPath = path.split('?')[0];

  if (urlPath === '/api/auth/google-accounts') {
    return { accounts: GOOGLE_ACCOUNTS };
  }

  if (urlPath === '/api/auth/google' && method === 'POST') {
    const email = String(body.email || '').trim().toLowerCase();
    const matched = GOOGLE_ACCOUNTS.find((a) => a.email.toLowerCase() === email);
    const name = matched?.name || body.name || email.split('@')[0] || 'Student';
    state.user = {
      id: 1,
      name,
      email: matched?.email || email,
      role: 'student',
      xp: matched?.xp ?? 6948,
      level: matched?.level ?? 7,
      rank_title: matched?.rank ?? 'Engineer',
      streak_days: matched?.streak ?? 2,
      avatar_initials: matched?.initials || name[0]?.toUpperCase() || 'M',
    };
    saveState(state);
    return { token: `local-demo-${btoa(state.user.email)}`, user: state.user };
  }

  if ((urlPath === '/api/auth/login' || urlPath === '/api/auth/signup') && method === 'POST') {
    const email = String(body.email || 'manshikumari.cs24@bmsce.ac.in').trim().toLowerCase();
    const matched = GOOGLE_ACCOUNTS.find((a) => a.email.toLowerCase() === email);
    state.user = {
      ...state.user,
      name: body.name || matched?.name || state.user.name,
      email,
    };
    saveState(state);
    return { token: `local-demo-${btoa(email)}`, user: state.user };
  }

  if (urlPath === '/api/auth/me') {
    return { user: state.user };
  }

  if (urlPath === '/api/notifications') {
    return {
      notifications: state.notifications,
      unreadCount: state.notifications.filter((n) => !n.is_read).length,
    };
  }

  if (urlPath === '/api/notifications/read-all' && method === 'POST') {
    state.notifications = state.notifications.map((n) => ({ ...n, is_read: 1 }));
    saveState(state);
    return { ok: true };
  }

  if (urlPath === '/api/dashboard') {
    return {
      user: state.user,
      levelInfo: { level: 7, rank: 'Engineer', minXp: 4000, maxXp: 7500, xpToNext: Math.max(0, 7500 - state.user.xp), progressPct: 84 },
      stats: { totalXp: state.user.xp, streakDays: state.user.streak_days, activeCourses: 2, totalEnrolled: 3, assignmentsCompleted: 0, assignmentsTotal: 0 },
      myCourses: COURSES,
      todaysChallenge: { title: 'Signal Grid', subtitle: 'Array & Prefix Sums · Easy', points: 100, contestId: 'cie-3-c-section' },
    };
  }

  if (urlPath === '/api/courses') {
    return { courses: COURSES };
  }

  const courseMatch = urlPath.match(/^\/api\/courses\/([^/]+)$/);
  if (courseMatch) {
    const course = COURSES.find((c) => c.id === courseMatch[1]) || COURSES[0];
    return { course, items: [] };
  }

  if (urlPath === '/api/contests') {
    return { contests: CONTESTS, total: CONTESTS.length, page: 1, totalPages: 1 };
  }

  const contestMatch = urlPath.match(/^\/api\/contests\/([^/]+)$/);
  if (contestMatch) {
    const contestId = contestMatch[1];
    const contest = CONTESTS.find((c) => c.id === contestId) || CONTESTS[0];
    const problemSet =
      contestId === 'see-exam-c-section'
        ? SEE_CODING_PROBLEMS.map((p, idx) => ({ ...p, id: 100 + idx + 1 }))
        : PROBLEMS;
    const quizSet = contestId === 'see-exam-c-section' ? SEE_QUIZ_QUESTIONS : QUIZ_QUESTIONS;
    const reg = state.registrations[contestId] || {
      contest_id: contestId,
      started_at: null,
      ends_at: null,
      finished_at: null,
      tab_switches: 0,
      window_blurs: 0,
      paste_attempts: 0,
      fullscreen_exits: 0,
      integrity_score: 99,
      activity_log: [],
    };
    const solvedIds = new Set(state.submissions.filter((s) => s.contest_id === contestId && s.verdict === 'Accepted').map((s) => s.problem_id));
    const problems = problemSet.map((p) => ({
      ...p,
      contest_id: contestId,
      sampleTests: p.testCases.filter((t) => t.isSample),
      solved: solvedIds.has(p.id),
    }));
    const quizAttempt = state.quizAttempts[contestId] || null;
    const problemBreakdown = problemSet.map((p) => ({
      code: p.code,
      title: p.title,
      points: p.points,
      earnedPoints: solvedIds.has(p.id) ? p.points : 0,
      solved: solvedIds.has(p.id),
      attempts: state.submissions.filter((s) => s.contest_id === contestId && s.problem_id === p.id).length,
    }));
    return {
      contest,
      registration: reg,
      problems,
      quizAttempt,
      quizQuestionCount: quizSet.length,
      scoreSummary: {
        codingScore: problemBreakdown.reduce((a, b) => a + b.earnedPoints, 0),
        maxCodingScore: problemSet.reduce((a, p) => a + p.points, 0),
        solvedCount: solvedIds.size,
        totalProblems: problemSet.length,
        quizScore: quizAttempt?.score ?? null,
        quizTotal: quizAttempt ? quizSet.length : null,
        totalSubmissions: state.submissions.filter((s) => s.contest_id === contestId).length,
        problemBreakdown,
      },
    };
  }

  const quizMatch = urlPath.match(/^\/api\/contests\/([^/]+)\/quiz$/);
  if (quizMatch) {
    const contestId = quizMatch[1];
    const contest = CONTESTS.find((c) => c.id === contestId) || CONTESTS[0];
    const quizSet = contestId === 'see-exam-c-section' ? SEE_QUIZ_QUESTIONS : QUIZ_QUESTIONS;
    return {
      contest,
      questions: quizSet.map(({ correct_index: _c, explanation: _e, ...rest }) => rest),
      attempt: state.quizAttempts[contestId] || null,
    };
  }

  const quizSubMatch = urlPath.match(/^\/api\/contests\/([^/]+)\/quiz\/submit$/);
  if (quizSubMatch && method === 'POST') {
    const contestId = quizSubMatch[1];
    const quizSet = contestId === 'see-exam-c-section' ? SEE_QUIZ_QUESTIONS : QUIZ_QUESTIONS;
    let score = 0;
    for (const q of quizSet) {
      if (Number(body.answers?.[String(q.question_number)]) === q.correct_index) score += 1;
    }
    const attempt = { score, total_questions: quizSet.length, completed_at: new Date().toISOString() };
    state.quizAttempts[contestId] = attempt;
    saveState(state);
    return { attempt, review: [] };
  }

  const arenaStartMatch = urlPath.match(/^\/api\/contests\/([^/]+)\/arena\/start$/);
  if (arenaStartMatch && method === 'POST') {
    const contestId = arenaStartMatch[1];
    const now = Date.now();
    const reg = state.registrations[contestId] || {
      contest_id: contestId,
      tab_switches: 0,
      window_blurs: 0,
      paste_attempts: 0,
      fullscreen_exits: 0,
      integrity_score: 99,
      activity_log: [],
    };
    reg.started_at = new Date(now).toISOString();
    reg.ends_at = new Date(now + 7200 * 1000).toISOString();
    reg.finished_at = null;
    state.registrations[contestId] = reg;
    saveState(state);
    return { startedAt: reg.started_at, endsAt: reg.ends_at, finishedAt: null, remainingSeconds: 7200 };
  }

  const arenaFinishMatch = urlPath.match(/^\/api\/contests\/([^/]+)\/arena\/finish$/);
  if (arenaFinishMatch && method === 'POST') {
    const contestId = arenaFinishMatch[1];
    const now = new Date().toISOString();
    if (state.registrations[contestId]) state.registrations[contestId].finished_at = now;
    saveState(state);
    const detail = await handleFallbackRequest(`/api/contests/${contestId}`);
    return { finishedAt: now, scoreSummary: detail.scoreSummary };
  }

  const runMatch = urlPath.match(/^\/api\/contests\/([^/]+)\/run$/);
  if (runMatch && method === 'POST') {
    const contestId = runMatch[1];
    const problemSet =
      contestId === 'see-exam-c-section'
        ? SEE_CODING_PROBLEMS.map((p, idx) => ({ ...p, id: 100 + idx + 1 }))
        : PROBLEMS;
    const prob = problemSet.find((p) => p.code === body.problemCode) || problemSet[0];
    if (body.customInput !== undefined && body.customInput !== null) {
      return { mode: 'custom', result: evaluateCodeLocal(body.language, body.code || '', String(body.customInput)) };
    }
    const samples = [...prob.testCases.filter((t) => t.isSample), ...(body.extraTests || [])];
    const list = body.testIndex !== undefined && body.testIndex !== null ? [samples[body.testIndex]] : samples;
    const results = list.map((tc, i) => {
      const r = evaluateCodeLocal(body.language, body.code || '', tc.input);
      return {
        index: body.testIndex !== undefined && body.testIndex !== null ? Number(body.testIndex) + 1 : i + 1,
        input: tc.input,
        expected: tc.expected,
        actual: r.stdout,
        stderr: r.stderr,
        runtimeMs: r.runtimeMs,
        passed: r.ok && r.stdout === tc.expected.trim(),
      };
    });
    return { mode: 'sample', passedCount: results.filter((r) => r.passed).length, totalCount: results.length, results };
  }

  const subMatch = urlPath.match(/^\/api\/contests\/([^/]+)\/submit$/);
  if (subMatch && method === 'POST') {
    const contestId = subMatch[1];
    const problemSet =
      contestId === 'see-exam-c-section'
        ? SEE_CODING_PROBLEMS.map((p, idx) => ({ ...p, id: 100 + idx + 1 }))
        : PROBLEMS;
    const prob = problemSet.find((p) => p.code === body.problemCode) || problemSet[0];
    let passed = 0;
    const testResults = prob.testCases.map((tc, i) => {
      const r = evaluateCodeLocal(body.language, body.code || '', tc.input);
      const ok = r.ok && r.stdout === tc.expected.trim();
      if (ok) passed += 1;
      return { index: i + 1, isSample: tc.isSample, passed: ok, runtimeMs: r.runtimeMs, status: ok ? 'Passed' : r.stderr ? 'Runtime Error' : 'Wrong Answer' };
    });
    const verdict = passed === prob.testCases.length ? 'Accepted' : 'Wrong Answer';
    const submission = {
      id: Date.now(),
      contest_id: contestId,
      problem_id: prob.id,
      problem_code: prob.code,
      problem_title: prob.title,
      language: body.language,
      verdict,
      passed_tests: passed,
      total_tests: prob.testCases.length,
      runtime_ms: 8,
      output_text: verdict === 'Accepted' ? `All ${prob.testCases.length} test cases passed.` : `${passed}/${prob.testCases.length} test cases passed.`,
    };
    state.submissions.unshift(submission);
    saveState(state);
    return { submission, testResults, pointsAwarded: verdict === 'Accepted' ? prob.points : 0 };
  }

  const subsListMatch = urlPath.match(/^\/api\/contests\/([^/]+)\/submissions$/);
  if (subsListMatch) {
    return { submissions: state.submissions.filter((s) => s.contest_id === subsListMatch[1]) };
  }

  if (urlPath.endsWith('/leaderboard')) {
    return { leaderboard: [{ user_id: 1, name: state.user.name, solved_count: 1, total_points: 100 }] };
  }

  if (urlPath.endsWith('/proctoring')) {
    return { registration: state.registrations[urlPath.split('/')[3]] || { integrity_score: 99, activity_log: [] } };
  }

  return { ok: true };
}

