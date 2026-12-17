export const HARD_CIE3_QUIZ_QUESTIONS = [
  {
    question_number: 1,
    topic: 'Arrays & Hashing',
    difficulty: 'Core',
    question_text:
      'In the Two Sum problem, what is the average time complexity of finding two indices using a Hash Map (dictionary) in a single pass?',
    code_snippet: null,
    options: ['O(n^2)', 'O(n log n)', 'O(n)', 'O(1)'],
    correct_index: 2,
    explanation:
      'Each array element is checked and inserted into the hash map in O(1) average time, giving O(n) total time.',
  },
  {
    question_number: 2,
    topic: 'Arrays & Hashing',
    difficulty: 'Core',
    question_text:
      'Given `nums = [2, 7, 11, 15]` and `target = 9`, which pair of 0-based indices adds up to `target`?',
    code_snippet: null,
    options: ['0 1', '1 2', '0 2', '2 3'],
    correct_index: 0,
    explanation: 'nums[0] + nums[1] = 2 + 7 = 9, so the indices are 0 and 1.',
  },
  {
    question_number: 3,
    topic: 'Arrays & Hashing',
    difficulty: 'Core',
    question_text:
      'What value do we look up in the hash map when visiting `nums[i]` to solve Two Sum?',
    code_snippet: null,
    options: [
      'target + nums[i]',
      'target - nums[i]',
      'nums[i] - target',
      'target * nums[i]',
    ],
    correct_index: 1,
    explanation: 'If `complement = target - nums[i]` is already in the map, then `nums[i] + complement == target`.',
  },
  {
    question_number: 4,
    topic: 'Math & Number Logic',
    difficulty: 'Core',
    question_text:
      'Which of the following integers is a palindrome?',
    code_snippet: null,
    options: ['-121', '10', '12321', '100'],
    correct_index: 2,
    explanation: '12321 reads the same forward and backward.',
  },
  {
    question_number: 5,
    topic: 'Math & Number Logic',
    difficulty: 'Core',
    question_text:
      'Which expression extracts the last digit of a positive integer `x`?',
    code_snippet: null,
    options: ['x / 10', 'x % 10', 'x * 10', 'x - 10'],
    correct_index: 1,
    explanation: 'The modulo operator `x % 10` returns the remainder when dividing by 10, which is the last digit.',
  },
  {
    question_number: 6,
    topic: 'Stacks & Parsing',
    difficulty: 'Core',
    question_text:
      'Which data structure is used to evaluate a Reverse Polish Notation (postfix) expression in O(n) time?',
    code_snippet: null,
    options: ['Queue', 'Stack', 'Binary Tree', 'Hash Set'],
    correct_index: 1,
    explanation: 'Operands are pushed onto a stack; when an operator appears, the top two operands are popped and the result is pushed back.',
  },
  {
    question_number: 7,
    topic: 'Stacks & Parsing',
    difficulty: 'Core',
    question_text:
      'What is the value of the Reverse Polish Notation expression `["2", "1", "+", "3", "*"]`?',
    code_snippet: null,
    options: ['7', '9', '6', '11'],
    correct_index: 1,
    explanation: 'First `2 + 1 = 3`, then `3 * 3 = 9`.',
  },
  {
    question_number: 8,
    topic: 'Stacks & Parsing',
    difficulty: 'Core',
    question_text:
      'In Reverse Polish Notation, when popping `b = stack.pop()` and then `a = stack.pop()` for the `-` operator, which order computes the correct result?',
    code_snippet: null,
    options: ['b - a', 'a - b', 'a + b', '-a - b'],
    correct_index: 1,
    explanation: 'The first popped element `b` is the right operand and the second popped element `a` is the left operand (`a - b`).',
  },
  {
    question_number: 9,
    topic: 'Greedy & Stock DP',
    difficulty: 'Core',
    question_text:
      'In Best Time to Buy and Sell Stock II (multiple transactions allowed), given `prices = [7, 1, 5, 3, 6, 4]`, what is the maximum profit?',
    code_snippet: null,
    options: ['5', '7', '6', '4'],
    correct_index: 1,
    explanation: 'Buy at 1 -> sell at 5 (+4), then buy at 3 -> sell at 6 (+3), total = 7.',
  },
  {
    question_number: 10,
    topic: 'Greedy & Stock DP',
    difficulty: 'Core',
    question_text:
      'In the O(n) greedy solution for Best Time to Buy and Sell Stock II, when do we add `prices[i] - prices[i - 1]` to total profit?',
    code_snippet: null,
    options: [
      'Whenever prices[i] < prices[i - 1]',
      'Whenever prices[i] > prices[i - 1]',
      'Only on the last day',
      'Only when prices[i] is even',
    ],
    correct_index: 1,
    explanation: 'Collecting every upward price difference `prices[i] > prices[i - 1]` achieves the maximum total profit in O(n) time and O(1) space.',
  },
];
