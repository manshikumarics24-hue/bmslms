export const SEE_QUIZ_QUESTIONS = [
  {
    question_number: 1,
    topic: 'Linked List',
    difficulty: 'Core',
    question_text: 'What is the time complexity to reverse a singly linked list of `n` nodes iteratively in-place?',
    code_snippet: null,
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
    correct_index: 2,
    explanation: 'Each node is visited once while updating its `next` pointer, taking O(n) time and O(1) space.',
  },
  {
    question_number: 2,
    topic: 'Linked List',
    difficulty: 'Core',
    question_text: 'Which algorithm detects a cycle in a linked list using O(1) extra space?',
    code_snippet: null,
    options: [
      'Floyd’s Tortoise and Hare (slow/fast pointers)',
      'Dijkstra’s shortest path',
      'Merge Sort',
      'Binary Search',
    ],
    correct_index: 0,
    explanation: 'A slow pointer (1 step) and fast pointer (2 steps) will always meet if a cycle exists.',
  },
  {
    question_number: 3,
    topic: 'Trees',
    difficulty: 'Core',
    question_text: 'Which traversal of a Binary Search Tree (BST) produces node values in sorted ascending order?',
    code_snippet: null,
    options: ['Preorder', 'Inorder', 'Postorder', 'Level-order'],
    correct_index: 1,
    explanation: 'Inorder traversal visits Left -> Root -> Right, yielding sorted values in a BST.',
  },
  {
    question_number: 4,
    topic: 'Trees',
    difficulty: 'Core',
    question_text: 'What is the maximum number of nodes in a binary tree of height `h` (where root is at height 1)?',
    code_snippet: null,
    options: ['2^h - 1', '2^(h-1)', 'h^2', '2h'],
    correct_index: 0,
    explanation: 'A full binary tree of height `h` has 1 + 2 + 4 + ... + 2^(h-1) = 2^h - 1 nodes.',
  },
  {
    question_number: 5,
    topic: 'Graphs · BFS & DFS',
    difficulty: 'Core',
    question_text: 'Which data structure is used to implement Breadth-First Search (BFS) on a graph?',
    code_snippet: null,
    options: ['Stack', 'Queue', 'Min-Heap', 'Disjoint Set'],
    correct_index: 1,
    explanation: 'BFS explores vertices level by level using a FIFO Queue.',
  },
  {
    question_number: 6,
    topic: 'Graphs · BFS & DFS',
    difficulty: 'Core',
    question_text: 'What is the time complexity of BFS or DFS on a graph with `V` vertices and `E` edges represented using an adjacency list?',
    code_snippet: null,
    options: ['O(V * E)', 'O(V + E)', 'O(V^2)', 'O(E log V)'],
    correct_index: 1,
    explanation: 'Each vertex and each edge is examined a constant number of times, giving O(V + E).',
  },
  {
    question_number: 7,
    topic: 'Graphs · BFS & DFS',
    difficulty: 'Core',
    question_text: 'Which traversal guarantees finding the shortest path (minimum number of edges) in an unweighted graph?',
    code_snippet: null,
    options: ['DFS', 'BFS', 'Topological Sort', 'Postorder'],
    correct_index: 1,
    explanation: 'BFS visits nodes in non-decreasing order of edge distance from the source.',
  },
  {
    question_number: 8,
    topic: 'Dynamic Programming',
    difficulty: 'Core',
    question_text: 'Which two properties must a problem satisfy to be solved effectively using Dynamic Programming?',
    code_snippet: null,
    options: [
      'Sorting & Hashing',
      'Optimal Substructure & Overlapping Subproblems',
      'Cycles & Negative Weights',
      'Recursion & Randomization',
    ],
    correct_index: 1,
    explanation: 'DP caches solutions to overlapping subproblems and combines optimal sub-solutions.',
  },
  {
    question_number: 9,
    topic: 'Dynamic Programming',
    difficulty: 'Core',
    question_text: 'In the Coin Change (minimum coins) DP problem for `amount = A` and `k` coin denominations, what is the time complexity?',
    code_snippet: null,
    options: ['O(A * k)', 'O(A + k)', 'O(2^A)', 'O(k log k)'],
    correct_index: 0,
    explanation: 'Computing `dp[1..A]` iterates over all `k` coins for each amount up to `A`, taking O(A * k) time.',
  },
  {
    question_number: 10,
    topic: 'Greedy Programming',
    difficulty: 'Core',
    question_text: 'In the Fractional Knapsack problem, which greedy choice yields the maximum total value?',
    code_snippet: null,
    options: [
      'Pick items with smallest weight first',
      'Pick items with highest value first',
      'Pick items with highest value-to-weight ratio first',
      'Pick items in reverse input order',
    ],
    correct_index: 2,
    explanation: 'Sorting by `value / weight` descending maximizes value per unit capacity.',
  },
  {
    question_number: 11,
    topic: 'Divide & Conquer',
    difficulty: 'Core',
    question_text: 'Which sorting algorithm uses Divide & Conquer with guaranteed O(n log n) worst-case time complexity?',
    code_snippet: null,
    options: ['Bubble Sort', 'Insertion Sort', 'Merge Sort', 'Selection Sort'],
    correct_index: 2,
    explanation: 'Merge Sort always splits the array in half and merges in O(n), giving T(n) = 2T(n/2) + O(n) = O(n log n).',
  },
  {
    question_number: 12,
    topic: 'Divide & Conquer',
    difficulty: 'Core',
    question_text: 'By the Master Theorem, what is the time complexity of the recurrence `T(n) = 2T(n/2) + n`?',
    code_snippet: null,
    options: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(log n)'],
    correct_index: 1,
    explanation: 'Case 2 of Master Theorem: `a = 2, b = 2, f(n) = n = Theta(n^(log_2 2))`, so `T(n) = Theta(n log n)`.',
  },
  {
    question_number: 13,
    topic: 'Backtracking',
    difficulty: 'Core',
    question_text: 'Which problem-solving paradigm explores candidate solutions incrementally and abandons ("prunes") a branch as soon as it violates constraints?',
    code_snippet: null,
    options: ['Backtracking', 'Tabulation DP', 'Binary Search', 'Hashing'],
    correct_index: 0,
    explanation: 'Backtracking builds choices recursively and undoes ("backtracks") the last choice upon hitting an invalid or completed state.',
  },
  {
    question_number: 14,
    topic: 'Backtracking',
    difficulty: 'Core',
    question_text: 'In the N-Queens backtracking problem, how many queens can be placed on an `N x N` chessboard so that no two attack each other (for `N = 4`)?',
    code_snippet: null,
    options: ['2', '3', '4', '8'],
    correct_index: 2,
    explanation: 'The N-Queens problem places `N` non-attacking queens on an `N x N` board (for N = 4, there are 2 valid placements of 4 queens).',
  },
  {
    question_number: 15,
    topic: 'Topological Sort',
    difficulty: 'Core',
    question_text: 'Topological sorting is ONLY possible on which type of graph?',
    code_snippet: null,
    options: [
      'Undirected Connected Graph',
      'Directed Acyclic Graph (DAG)',
      'Complete Undirected Graph',
      'Weighted Graph with Negative Cycles',
    ],
    correct_index: 1,
    explanation: 'A cycle creates circular dependencies, so only Directed Acyclic Graphs (DAGs) have a valid topological ordering.',
  },
  {
    question_number: 16,
    topic: 'Topological Sort',
    difficulty: 'Core',
    question_text: 'In Kahn’s Algorithm for Topological Sort, which vertices are pushed into the queue initially?',
    code_snippet: null,
    options: [
      'Vertices with out-degree 0',
      'Vertices with in-degree 0',
      'Vertices with highest degree',
      'All leaf vertices only',
    ],
    correct_index: 1,
    explanation: 'Vertices with in-degree 0 have no unmet prerequisites and can be scheduled first.',
  },
  {
    question_number: 17,
    topic: 'Minimum Spanning Tree',
    difficulty: 'Core',
    question_text: 'How many edges does a Minimum Spanning Tree (MST) of a connected undirected graph with `V` vertices always contain?',
    code_snippet: null,
    options: ['V', 'V - 1', 'V + 1', 'E - V'],
    correct_index: 1,
    explanation: 'Any spanning tree of `V` vertices has exactly `V - 1` edges and no cycles.',
  },
  {
    question_number: 18,
    topic: 'Minimum Spanning Tree',
    difficulty: 'Core',
    question_text: 'Kruskal’s MST algorithm sorts all edges by weight and uses which data structure to efficiently detect cycles?',
    code_snippet: null,
    options: [
      'Stack',
      'Disjoint Set Union (Union-Find)',
      'Trie',
      'Segment Tree',
    ],
    correct_index: 1,
    explanation: 'Union-Find checks whether two endpoints belong to the same connected component in nearly O(1) amortized time.',
  },
  {
    question_number: 19,
    topic: 'Minimum Spanning Tree',
    difficulty: 'Core',
    question_text: 'Prim’s MST algorithm grows a single tree starting from an arbitrary vertex by repeatedly selecting what?',
    code_snippet: null,
    options: [
      'The maximum-weight edge in the graph',
      'The minimum-weight edge connecting a visited vertex to an unvisited vertex',
      'Any edge forming a cycle',
      'The vertex with lowest ID',
    ],
    correct_index: 1,
    explanation: 'Prim’s greedy cut property picks the lightest edge crossing from the current MST set to the remaining vertices.',
  },
  {
    question_number: 20,
    topic: 'Programming Competition Sphere',
    difficulty: 'Core',
    question_text: 'If a competitive programming problem has `N <= 10^5` and a 1-second time limit, which time complexity will comfortably pass without Time Limit Exceeded?',
    code_snippet: null,
    options: ['O(N^2)', 'O(2^N)', 'O(N log N)', 'O(N^3)'],
    correct_index: 2,
    explanation: 'For N = 10^5, O(N log N) performs ~1.7 * 10^6 operations (well under ~10^8 ops/sec), whereas O(N^2) performs 10^10 ops and TLEs.',
  },
];

export const SEE_CODING_PROBLEMS = [
  {
    code: 'A',
    title: 'Reverse Linked List',
    topic: 'Linked List',
    difficulty: 'Beginner',
    points: 100,
    time_limit_sec: 2,
    memory_limit_mb: 256,
    description:
      'Given the `head` of a singly linked list, reverse the list, and return the reversed list.\n\nInput format: Line 1 = `n` (number of nodes), Line 2 = `n` space-separated node values. Print the reversed node values separated by spaces (print nothing if `n = 0`).',
    examples: [
      {
        label: 'Example 1',
        displayInput: 'head = [1,2,3,4,5]',
        displayOutput: '[5,4,3,2,1]',
        input: '5\n1 2 3 4 5',
        output: '5 4 3 2 1',
        explanation: 'Reversing the linked list 1 -> 2 -> 3 -> 4 -> 5 yields 5 -> 4 -> 3 -> 2 -> 1.',
      },
      {
        label: 'Example 2',
        displayInput: 'head = [1,2]',
        displayOutput: '[2,1]',
        input: '2\n1 2',
        output: '2 1',
        explanation: '',
      },
    ],
    constraints: ['The number of nodes in the list is in the range [0, 5000].', '-5000 <= Node.val <= 5000'],
    starterCode: {
      Python: `import sys

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_list(head):
    prev, curr = None, head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    vals = [int(x) for x in data[1:1 + n]]

    dummy = ListNode(0)
    tail = dummy
    for v in vals:
        tail.next = ListNode(v)
        tail = tail.next

    rev = reverse_list(dummy.next)
    out = []
    while rev:
        out.append(str(rev.val))
        rev = rev.next
    print(" ".join(out))

main()
`,
      JavaScript: `const fs = require('fs');

function main() {
  const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);
  if (!data[0]) return;
  const n = Number(data[0]);
  const vals = data.slice(1, 1 + n).map(Number);

  const reversed = [];
  for (let i = vals.length - 1; i >= 0; i--) {
    reversed.push(vals[i]);
  }
  console.log(reversed.join(' '));
}

main();
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    vector<int> vals(n);
    for (int i = 0; i < n; i++) cin >> vals[i];

    for (int i = n - 1; i >= 0; i--) {
        cout << vals[i] << (i > 0 ? " " : "");
    }
    cout << "\\n";
    return 0;
}
`,
      Java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] vals = new int[n];
        for (int i = 0; i < n; i++) vals[i] = sc.nextInt();

        StringBuilder sb = new StringBuilder();
        for (int i = n - 1; i >= 0; i--) {
            if (sb.length() > 0) sb.append(" ");
            sb.append(vals[i]);
        }
        System.out.println(sb.toString());
    }
}
`,
    },
    testCases: [
      { input: '5\n1 2 3 4 5', expected: '5 4 3 2 1', isSample: true },
      { input: '2\n1 2', expected: '2 1', isSample: true },
      { input: '1\n42', expected: '42', isSample: false },
      { input: '4\n-10 0 5 10', expected: '10 5 0 -10', isSample: false },
      { input: '3\n9 8 7', expected: '7 8 9', isSample: false },
    ],
  },
  {
    code: 'B',
    title: 'Maximum Depth of Binary Tree',
    topic: 'Trees · DFS/BFS',
    difficulty: 'Beginner',
    points: 100,
    time_limit_sec: 2,
    memory_limit_mb: 256,
    description:
      'Given the `root` of a binary tree, return its **maximum depth**.\n\nA binary tree’s maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.\n\nInput format: Line 1 = `n` (tokens in level-order representation), Line 2 = `n` tokens (integer or `null`). Print a single integer.',
    examples: [
      {
        label: 'Example 1',
        displayInput: 'root = [3,9,20,null,null,15,7]',
        displayOutput: '3',
        input: '7\n3 9 20 null null 15 7',
        output: '3',
        explanation: 'The longest root-to-leaf path has 3 nodes (3 -> 20 -> 15 or 3 -> 20 -> 7).',
      },
      {
        label: 'Example 2',
        displayInput: 'root = [1,null,2]',
        displayOutput: '2',
        input: '3\n1 null 2',
        output: '2',
        explanation: '',
      },
    ],
    constraints: ['The number of nodes in the tree is in the range [0, 10^4].', '-100 <= Node.val <= 100'],
    starterCode: {
      Python: `import sys

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    tokens = data[1:1 + n]

    # TODO: build tree from level-order tokens and print maximum depth
    pass

main()
`,
      JavaScript: `const fs = require('fs');

function main() {
  const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);
  if (!data[0]) return;
  const n = Number(data[0]);
  const tokens = data.slice(1, 1 + n);

  // TODO: print maximum depth of the binary tree
}

main();
`,
      'C++': `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    vector<string> tokens(n);
    for (int i = 0; i < n; i++) cin >> tokens[i];

    // TODO: print maximum depth of the binary tree
    return 0;
}
`,
      Java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        String[] tokens = new String[n];
        for (int i = 0; i < n; i++) tokens[i] = sc.next();

        // TODO: print maximum depth of the binary tree
    }
}
`,
    },
    testCases: [
      { input: '7\n3 9 20 null null 15 7', expected: '3', isSample: true },
      { input: '3\n1 null 2', expected: '2', isSample: true },
      { input: '1\n5', expected: '1', isSample: false },
      { input: '5\n1 2 null 3 null', expected: '3', isSample: false },
      { input: '7\n1 2 3 4 5 6 7', expected: '3', isSample: false },
    ],
  },
  {
    code: 'C',
    title: 'Number of Islands',
    topic: 'Graphs · BFS & DFS',
    difficulty: 'Intermediate',
    points: 100,
    time_limit_sec: 2,
    memory_limit_mb: 256,
    description:
      'Given an `m x n` 2D binary grid `grid` which represents a map of `1`s (land) and `0`s (water), return the number of islands.\n\nAn **island** is surrounded by water and is formed by connecting adjacent lands horizontally or vertically. You may assume all four edges of the grid are surrounded by water.\n\nInput format: Line 1 = `m n`, followed by `m` lines each containing `n` characters (`0` or `1`).',
    examples: [
      {
        label: 'Example 1',
        displayInput: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]',
        displayOutput: '1',
        input: '4 5\n11110\n11010\n11000\n00000',
        output: '1',
        explanation: 'All land cells are connected into 1 single island.',
      },
      {
        label: 'Example 2',
        displayInput: 'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]',
        displayOutput: '3',
        input: '4 5\n11000\n11000\n00100\n00011',
        output: '3',
        explanation: 'There are 3 disconnected land components.',
      },
    ],
    constraints: ['m == grid.length, n == grid[i].length', '1 <= m, n <= 300'],
    starterCode: {
      Python: `import sys

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    m, n = int(data[0]), int(data[1])
    grid = [list(row) for row in data[2:2 + m]]

    # TODO: print the number of islands using BFS or DFS
    pass

main()
`,
      JavaScript: `const fs = require('fs');

function main() {
  const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);
  if (!data[0]) return;
  const m = Number(data[0]), n = Number(data[1]);
  const grid = data.slice(2, 2 + m).map((r) => r.split(''));

  // TODO: print the number of islands using BFS or DFS
}

main();
`,
      'C++': `#include <iostream>
#include <string>
#include <vector>
using namespace std;

int main() {
    int m, n;
    if (!(cin >> m >> n)) return 0;
    vector<string> grid(m);
    for (int i = 0; i < m; i++) cin >> grid[i];

    // TODO: print the number of islands using BFS or DFS
    return 0;
}
`,
      Java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int m = sc.nextInt(), n = sc.nextInt();
        char[][] grid = new char[m][];
        for (int i = 0; i < m; i++) grid[i] = sc.next().toCharArray();

        // TODO: print the number of islands using BFS or DFS
    }
}
`,
    },
    testCases: [
      { input: '4 5\n11110\n11010\n11000\n00000', expected: '1', isSample: true },
      { input: '4 5\n11000\n11000\n00100\n00011', expected: '3', isSample: true },
      { input: '2 2\n00\n00', expected: '0', isSample: false },
      { input: '3 3\n101\n010\n101', expected: '5', isSample: false },
      { input: '1 4\n1011', expected: '2', isSample: false },
    ],
  },
  {
    code: 'D',
    title: 'Course Schedule',
    topic: 'Topological Sort',
    difficulty: 'Intermediate',
    points: 100,
    time_limit_sec: 2,
    memory_limit_mb: 256,
    description:
      'There are a total of `numCourses` courses you have to take, labeled from `0` to `numCourses - 1`. You are given an array `prerequisites` where `prerequisites[i] = [a, b]` indicates that you **must** take course `b` first if you want to take course `a`.\n\nReturn `true` if you can finish all courses. Otherwise, return `false`.\n\nInput format: Line 1 = `numCourses m`, followed by `m` lines of `a b`.',
    examples: [
      {
        label: 'Example 1',
        displayInput: 'numCourses = 2, prerequisites = [[1,0]]',
        displayOutput: 'true',
        input: '2 1\n1 0',
        output: 'true',
        explanation: 'Take course 0 first, then course 1.',
      },
      {
        label: 'Example 2',
        displayInput: 'numCourses = 2, prerequisites = [[1,0],[0,1]]',
        displayOutput: 'false',
        input: '2 2\n1 0\n0 1',
        output: 'false',
        explanation: 'Cycle between course 0 and course 1 makes it impossible.',
      },
    ],
    constraints: ['1 <= numCourses <= 2000', '0 <= prerequisites.length <= 5000'],
    starterCode: {
      Python: `import sys

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    n, m = int(data[0]), int(data[1])
    edges = [(int(data[2 + 2*i]), int(data[3 + 2*i])) for i in range(m)]

    # TODO: print "true" if topological ordering exists else "false"
    pass

main()
`,
      JavaScript: `const fs = require('fs');

function main() {
  const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);
  if (!data[0]) return;
  const n = Number(data[0]), m = Number(data[1]);
  const edges = [];
  for (let i = 0; i < m; i++) edges.push([Number(data[2 + 2*i]), Number(data[3 + 2*i])]);

  // TODO: print "true" if all courses can be finished else "false"
}

main();
`,
      'C++': `#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n, m;
    if (!(cin >> n >> m)) return 0;
    vector<pair<int, int>> edges(m);
    for (int i = 0; i < m; i++) cin >> edges[i].first >> edges[i].second;

    // TODO: print "true" if all courses can be finished else "false"
    return 0;
}
`,
      Java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt(), m = sc.nextInt();
        int[][] edges = new int[m][2];
        for (int i = 0; i < m; i++) {
            edges[i][0] = sc.nextInt();
            edges[i][1] = sc.nextInt();
        }

        // TODO: print "true" if all courses can be finished else "false"
    }
}
`,
    },
    testCases: [
      { input: '2 1\n1 0', expected: 'true', isSample: true },
      { input: '2 2\n1 0\n0 1', expected: 'false', isSample: true },
      { input: '4 3\n1 0\n2 1\n3 2', expected: 'true', isSample: false },
      { input: '3 3\n0 1\n1 2\n2 0', expected: 'false', isSample: false },
      { input: '3 0', expected: 'true', isSample: false },
    ],
  },
  {
    code: 'E',
    title: 'Climbing Stairs',
    topic: 'Dynamic Programming',
    difficulty: 'Beginner',
    points: 100,
    time_limit_sec: 2,
    memory_limit_mb: 256,
    description:
      'You are climbing a staircase. It takes `n` steps to reach the top.\n\nEach time you can either climb `1` or `2` steps. In how many distinct ways can you climb to the top?',
    examples: [
      {
        label: 'Example 1',
        displayInput: 'n = 2',
        displayOutput: '2',
        input: '2',
        output: '2',
        explanation: '1. 1 step + 1 step  |  2. 2 steps',
      },
      {
        label: 'Example 2',
        displayInput: 'n = 3',
        displayOutput: '3',
        input: '3',
        output: '3',
        explanation: '1. 1+1+1  |  2. 1+2  |  3. 2+1',
      },
    ],
    constraints: ['1 <= n <= 45'],
    starterCode: {
      Python: `import sys

def main():
    s = sys.stdin.read().strip()
    if not s:
        return
    n = int(s)

    # TODO: print number of distinct ways to climb n steps
    pass

main()
`,
      JavaScript: `const fs = require('fs');

function main() {
  const s = fs.readFileSync(0, 'utf8').trim();
  if (!s) return;
  const n = Number(s);

  // TODO: print number of distinct ways to climb n steps
}

main();
`,
      'C++': `#include <iostream>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;

    // TODO: print number of distinct ways to climb n steps
    return 0;
}
`,
      Java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();

        // TODO: print number of distinct ways to climb n steps
    }
}
`,
    },
    testCases: [
      { input: '2', expected: '2', isSample: true },
      { input: '3', expected: '3', isSample: true },
      { input: '1', expected: '1', isSample: false },
      { input: '5', expected: '8', isSample: false },
      { input: '10', expected: '89', isSample: false },
    ],
  },
  {
    code: 'F',
    title: 'Coin Change',
    topic: 'Dynamic Programming',
    difficulty: 'Intermediate',
    points: 100,
    time_limit_sec: 2,
    memory_limit_mb: 256,
    description:
      'You are given an integer array `coins` representing coins of different denominations and an integer `amount` representing a total amount of money.\n\nReturn the **fewest number of coins** that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return `-1`.\n\nInput format: Line 1 = `n`, Line 2 = `n` coin values, Line 3 = `amount`.',
    examples: [
      {
        label: 'Example 1',
        displayInput: 'coins = [1,2,5], amount = 11',
        displayOutput: '3',
        input: '3\n1 2 5\n11',
        output: '3',
        explanation: '11 = 5 + 5 + 1',
      },
      {
        label: 'Example 2',
        displayInput: 'coins = [2], amount = 3',
        displayOutput: '-1',
        input: '1\n2\n3',
        output: '-1',
        explanation: 'Amount 3 cannot be formed using only coin 2.',
      },
    ],
    constraints: ['1 <= coins.length <= 12', '1 <= coins[i] <= 2^31 - 1', '0 <= amount <= 10^4'],
    starterCode: {
      Python: `import sys

def main():
    data = sys.stdin.read().split()
    if not data:
        return
    n = int(data[0])
    coins = [int(x) for x in data[1:1 + n]]
    amount = int(data[1 + n])

    dp = [amount + 1] * (amount + 1)
    dp[0] = 0
    for a in range(1, amount + 1):
        for c in coins:
            if c <= a:
                dp[a] = min(dp[a], dp[a - c] + 1)

    print(dp[amount] if dp[amount] <= amount else -1)

main()
`,
      JavaScript: `const fs = require('fs');

function main() {
  const data = fs.readFileSync(0, 'utf8').trim().split(/\\s+/);
  if (!data[0]) return;
  const n = Number(data[0]);
  const coins = data.slice(1, 1 + n).map(Number);
  const amount = Number(data[1 + n]);

  const dp = Array(amount + 1).fill(amount + 1);
  dp[0] = 0;
  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
    }
  }
  console.log(dp[amount] <= amount ? dp[amount] : -1);
}

main();
`,
      'C++': `#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    if (!(cin >> n)) return 0;
    vector<int> coins(n);
    for (int i = 0; i < n; i++) cin >> coins[i];
    int amount;
    cin >> amount;

    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; a++) {
        for (int c : coins) {
            if (c <= a) dp[a] = min(dp[a], dp[a - c] + 1);
        }
    }
    cout << (dp[amount] <= amount ? dp[amount] : -1) << "\\n";
    return 0;
}
`,
      Java: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        if (!sc.hasNextInt()) return;
        int n = sc.nextInt();
        int[] coins = new int[n];
        for (int i = 0; i < n; i++) coins[i] = sc.nextInt();
        int amount = sc.nextInt();

        int[] dp = new int[amount + 1];
        Arrays.fill(dp, amount + 1);
        dp[0] = 0;
        for (int a = 1; a <= amount; a++) {
            for (int c : coins) {
                if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
            }
        }
        System.out.println(dp[amount] <= amount ? dp[amount] : -1);
    }
}
`,
    },
    testCases: [
      { input: '3\n1 2 5\n11', expected: '3', isSample: true },
      { input: '1\n2\n3', expected: '-1', isSample: true },
      { input: '1\n1\n0', expected: '0', isSample: false },
      { input: '3\n1 3 4\n6', expected: '2', isSample: false },
      { input: '3\n2 5 10\n27', expected: '4', isSample: false },
    ],
  },
];

