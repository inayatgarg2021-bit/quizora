// Curated, version-controlled QUIZORA learning content. User activity is stored separately.
export const QUESTION_BANK_VERSION = 1;
export const INITIAL_QUIZZES = [
  {
    "id": "quizora-core-01",
    "title": "Arrays & Strings",
    "category": "Data Structures & Algorithms",
    "difficulty": "Beginner",
    "duration": 12,
    "description": "Core operations, indexing, traversal and common string concepts.",
    "questions": [
      {
        "id": "qz01-q01",
        "text": "In a zero-indexed array, what is the index of its first element?",
        "options": [
          "0",
          "1",
          "-1",
          "Depends on its size"
        ],
        "correctIndex": 0,
        "explanation": "Array indexing conventionally starts at index 0.",
        "topic": "Arrays & Strings"
      },
      {
        "id": "qz01-q02",
        "text": "What is the time complexity of accessing an array element by index?",
        "options": [
          "O(1)",
          "O(log n)",
          "O(n)",
          "O(n log n)"
        ],
        "correctIndex": 0,
        "explanation": "The address is computed directly from the base address and index.",
        "topic": "Arrays & Strings"
      },
      {
        "id": "qz01-q03",
        "text": "Which operation usually requires shifting elements in a contiguous array?",
        "options": [
          "Reading an element",
          "Inserting at the beginning",
          "Reading the last element",
          "Updating an existing index"
        ],
        "correctIndex": 1,
        "explanation": "Inserting at the beginning shifts the existing elements to make room.",
        "topic": "Arrays & Strings"
      },
      {
        "id": "qz01-q04",
        "text": "What does the length of a string represent?",
        "options": [
          "Number of characters",
          "Number of words only",
          "Memory address",
          "Number of unique characters"
        ],
        "correctIndex": 0,
        "explanation": "String length counts its characters or code units according to the language.",
        "topic": "Arrays & Strings"
      },
      {
        "id": "qz01-q05",
        "text": "Which technique is commonly used to reverse an array in-place?",
        "options": [
          "Two pointers from both ends",
          "Breadth-first search",
          "Binary search",
          "Hashing every element"
        ],
        "correctIndex": 0,
        "explanation": "Swap the left and right elements while moving pointers inward.",
        "topic": "Arrays & Strings"
      },
      {
        "id": "qz01-q06",
        "text": "What is a common use of a prefix-sum array?",
        "options": [
          "Answer range-sum queries efficiently",
          "Sort values alphabetically",
          "Detect cycles in graphs",
          "Allocate linked-list nodes"
        ],
        "correctIndex": 0,
        "explanation": "Prefix sums allow a range sum to be calculated from two prefix values.",
        "topic": "Arrays & Strings"
      },
      {
        "id": "qz01-q07",
        "text": "Which condition is necessary before applying binary search?",
        "options": [
          "The data must be sorted",
          "All values must be positive",
          "The array must have even length",
          "There must be no duplicates"
        ],
        "correctIndex": 0,
        "explanation": "Binary search relies on sorted order to discard half the search space.",
        "topic": "Arrays & Strings"
      },
      {
        "id": "qz01-q08",
        "text": "What is the worst-case time complexity of linear search?",
        "options": [
          "O(1)",
          "O(log n)",
          "O(n)",
          "O(n²)"
        ],
        "correctIndex": 2,
        "explanation": "The target may be at the final position or absent, requiring n checks.",
        "topic": "Arrays & Strings"
      },
      {
        "id": "qz01-q09",
        "text": "Which data structure is most suitable for checking balanced brackets?",
        "options": [
          "Stack",
          "Queue",
          "Graph",
          "Heap"
        ],
        "correctIndex": 0,
        "explanation": "A stack tracks the most recently opened bracket.",
        "topic": "Arrays & Strings"
      },
      {
        "id": "qz01-q10",
        "text": "Why can repeated string concatenation be expensive in some languages?",
        "options": [
          "Strings may be immutable, causing new strings to be created",
          "It always sorts the characters",
          "It changes every character to uppercase",
          "It requires a graph traversal"
        ],
        "correctIndex": 0,
        "explanation": "With immutable strings, concatenation can allocate and copy a new string each time.",
        "topic": "Arrays & Strings"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-02",
    "title": "Linked Lists",
    "category": "Data Structures & Algorithms",
    "difficulty": "Beginner",
    "duration": 12,
    "description": "Nodes, pointers, traversal and linked-list operations.",
    "questions": [
      {
        "id": "qz02-q01",
        "text": "What does a node in a singly linked list usually store?",
        "options": [
          "Data and a next pointer",
          "Only an array index",
          "Two child pointers",
          "A priority value only"
        ],
        "correctIndex": 0,
        "explanation": "A singly linked node stores its value and a reference to the next node.",
        "topic": "Linked Lists"
      },
      {
        "id": "qz02-q02",
        "text": "What is the time complexity of accessing the k-th node in a singly linked list?",
        "options": [
          "O(1)",
          "O(log n)",
          "O(n)",
          "O(n log n)"
        ],
        "correctIndex": 2,
        "explanation": "Nodes must be followed sequentially from the head.",
        "topic": "Linked Lists"
      },
      {
        "id": "qz02-q03",
        "text": "Which operation is O(1) when a head pointer is available?",
        "options": [
          "Insert at the head",
          "Find the middle node",
          "Access the last node",
          "Search by value"
        ],
        "correctIndex": 0,
        "explanation": "A new node can point to the current head and become the head.",
        "topic": "Linked Lists"
      },
      {
        "id": "qz02-q04",
        "text": "What does the tail pointer usually reference?",
        "options": [
          "Last node",
          "First node",
          "Middle node",
          "Previous node of head"
        ],
        "correctIndex": 0,
        "explanation": "The tail pointer refers to the final node in the list.",
        "topic": "Linked Lists"
      },
      {
        "id": "qz02-q05",
        "text": "Which pointer arrangement identifies the end of a typical singly linked list?",
        "options": [
          "next is null",
          "next points to head",
          "next points to itself",
          "data is zero"
        ],
        "correctIndex": 0,
        "explanation": "The final node has no successor, represented by null.",
        "topic": "Linked Lists"
      },
      {
        "id": "qz02-q06",
        "text": "Which algorithm can detect a cycle using O(1) extra space?",
        "options": [
          "Floyd slow-and-fast pointers",
          "Merge sort",
          "Dijkstra algorithm",
          "Binary search"
        ],
        "correctIndex": 0,
        "explanation": "Two pointers moving at different speeds meet if a cycle exists.",
        "topic": "Linked Lists"
      },
      {
        "id": "qz02-q07",
        "text": "In a doubly linked list, each node commonly has which links?",
        "options": [
          "Previous and next",
          "Left and right child",
          "Parent and root",
          "Front and rear queue"
        ],
        "correctIndex": 0,
        "explanation": "Doubly linked nodes link to both their predecessor and successor.",
        "topic": "Linked Lists"
      },
      {
        "id": "qz02-q08",
        "text": "What is a disadvantage of linked lists compared with arrays?",
        "options": [
          "No constant-time indexed access",
          "Cannot grow dynamically",
          "Insertion is always O(n)",
          "They require contiguous memory"
        ],
        "correctIndex": 0,
        "explanation": "A linked list must be traversed to reach a position.",
        "topic": "Linked Lists"
      },
      {
        "id": "qz02-q09",
        "text": "What must be updated when deleting the head node?",
        "options": [
          "The head reference",
          "Every node value",
          "The array capacity",
          "The sorting order"
        ],
        "correctIndex": 0,
        "explanation": "The head should point to the second node.",
        "topic": "Linked Lists"
      },
      {
        "id": "qz02-q10",
        "text": "Which structure is naturally represented by a circular linked list?",
        "options": [
          "A round-robin cycle",
          "A binary search tree only",
          "A hash table bucket only",
          "A recursion stack only"
        ],
        "correctIndex": 0,
        "explanation": "The final node links back to the first, forming a cycle.",
        "topic": "Linked Lists"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-03",
    "title": "Stacks & Queues",
    "category": "Data Structures & Algorithms",
    "difficulty": "Beginner",
    "duration": 12,
    "description": "LIFO and FIFO structures, operations and practical applications.",
    "questions": [
      {
        "id": "qz03-q01",
        "text": "A stack follows which principle?",
        "options": [
          "LIFO",
          "FIFO",
          "Random access",
          "Priority first"
        ],
        "correctIndex": 0,
        "explanation": "Last In, First Out means the newest item is removed first.",
        "topic": "Stacks & Queues"
      },
      {
        "id": "qz03-q02",
        "text": "Which operation adds an item to a stack?",
        "options": [
          "Push",
          "Pop",
          "Dequeue",
          "Peek"
        ],
        "correctIndex": 0,
        "explanation": "Push places a new item on the top of the stack.",
        "topic": "Stacks & Queues"
      },
      {
        "id": "qz03-q03",
        "text": "Which operation removes the top item from a stack?",
        "options": [
          "Pop",
          "Push",
          "Enqueue",
          "Front"
        ],
        "correctIndex": 0,
        "explanation": "Pop removes and returns the top element.",
        "topic": "Stacks & Queues"
      },
      {
        "id": "qz03-q04",
        "text": "A standard queue follows which principle?",
        "options": [
          "FIFO",
          "LIFO",
          "Sorted order",
          "Depth-first order"
        ],
        "correctIndex": 0,
        "explanation": "First In, First Out removes the oldest enqueued item first.",
        "topic": "Stacks & Queues"
      },
      {
        "id": "qz03-q05",
        "text": "Which operation inserts an item into a queue?",
        "options": [
          "Enqueue",
          "Dequeue",
          "Pop",
          "Peek"
        ],
        "correctIndex": 0,
        "explanation": "Enqueue adds an element at the rear of the queue.",
        "topic": "Stacks & Queues"
      },
      {
        "id": "qz03-q06",
        "text": "Which data structure is used by breadth-first search?",
        "options": [
          "Queue",
          "Stack only",
          "Binary heap only",
          "Hash set only"
        ],
        "correctIndex": 0,
        "explanation": "BFS processes vertices in discovery order using a queue.",
        "topic": "Stacks & Queues"
      },
      {
        "id": "qz03-q07",
        "text": "Which data structure is commonly used for function calls?",
        "options": [
          "Call stack",
          "Circular queue",
          "Priority queue",
          "Disjoint set"
        ],
        "correctIndex": 0,
        "explanation": "The runtime stack stores active function frames.",
        "topic": "Stacks & Queues"
      },
      {
        "id": "qz03-q08",
        "text": "What is the main benefit of a circular queue in an array implementation?",
        "options": [
          "Reuse freed positions",
          "Keep all values sorted",
          "Allow constant-time middle deletion",
          "Avoid maintaining indices"
        ],
        "correctIndex": 0,
        "explanation": "Wrap-around indexing reuses slots freed at the front.",
        "topic": "Stacks & Queues"
      },
      {
        "id": "qz03-q09",
        "text": "What does peek usually do?",
        "options": [
          "Read the next item without removing it",
          "Remove every item",
          "Sort the structure",
          "Insert at the rear"
        ],
        "correctIndex": 0,
        "explanation": "Peek inspects the top/front item without changing the structure.",
        "topic": "Stacks & Queues"
      },
      {
        "id": "qz03-q10",
        "text": "Which queue removes the item with the highest priority first?",
        "options": [
          "Priority queue",
          "Simple stack",
          "Deque only",
          "Linked list without ordering"
        ],
        "correctIndex": 0,
        "explanation": "A priority queue orders removal by priority rather than arrival time.",
        "topic": "Stacks & Queues"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-04",
    "title": "Trees & Binary Search Trees",
    "category": "Data Structures & Algorithms",
    "difficulty": "Intermediate",
    "duration": 12,
    "description": "Tree terminology, traversals, BST ordering and balanced trees.",
    "questions": [
      {
        "id": "qz04-q01",
        "text": "A node with no children is called what?",
        "options": [
          "Leaf",
          "Root",
          "Ancestor",
          "Sibling"
        ],
        "correctIndex": 0,
        "explanation": "A leaf node has degree zero.",
        "topic": "Trees & Binary Search Trees"
      },
      {
        "id": "qz04-q02",
        "text": "Which traversal visits a binary search tree in ascending order?",
        "options": [
          "Inorder",
          "Preorder",
          "Postorder",
          "Level order"
        ],
        "correctIndex": 0,
        "explanation": "Inorder traversal visits left subtree, node, then right subtree.",
        "topic": "Trees & Binary Search Trees"
      },
      {
        "id": "qz04-q03",
        "text": "In a binary tree, how many children can a node have at most?",
        "options": [
          "Two",
          "One",
          "Three",
          "Unlimited"
        ],
        "correctIndex": 0,
        "explanation": "A binary tree node has at most a left and a right child.",
        "topic": "Trees & Binary Search Trees"
      },
      {
        "id": "qz04-q04",
        "text": "What is the root of a tree?",
        "options": [
          "The top node with no parent",
          "The last leaf",
          "Any node with two children",
          "The deepest node"
        ],
        "correctIndex": 0,
        "explanation": "The root is the unique starting node and has no parent.",
        "topic": "Trees & Binary Search Trees"
      },
      {
        "id": "qz04-q05",
        "text": "What is the average search time in a reasonably balanced BST?",
        "options": [
          "O(log n)",
          "O(1)",
          "O(n²)",
          "O(2ⁿ)"
        ],
        "correctIndex": 0,
        "explanation": "Each comparison eliminates one subtree, giving logarithmic height.",
        "topic": "Trees & Binary Search Trees"
      },
      {
        "id": "qz04-q06",
        "text": "What is the worst-case search time in a skewed BST?",
        "options": [
          "O(n)",
          "O(log n)",
          "O(1)",
          "O(n log n)"
        ],
        "correctIndex": 0,
        "explanation": "A skewed tree can behave like a linked list.",
        "topic": "Trees & Binary Search Trees"
      },
      {
        "id": "qz04-q07",
        "text": "Which traversal visits the root before its subtrees?",
        "options": [
          "Preorder",
          "Inorder",
          "Postorder",
          "Reverse level order"
        ],
        "correctIndex": 0,
        "explanation": "Preorder visits node, left subtree, then right subtree.",
        "topic": "Trees & Binary Search Trees"
      },
      {
        "id": "qz04-q08",
        "text": "What property defines a max-heap?",
        "options": [
          "Each parent is at least as large as its children",
          "Every left child is smaller than every right child",
          "All leaves are sorted",
          "The root is always the smallest"
        ],
        "correctIndex": 0,
        "explanation": "The max-heap order property places a maximum value at the root.",
        "topic": "Trees & Binary Search Trees"
      },
      {
        "id": "qz04-q09",
        "text": "What is the height of a tree commonly measured as?",
        "options": [
          "Longest path from root to a leaf",
          "Number of nodes at the root",
          "Number of children of the root",
          "Total number of edges in all branches"
        ],
        "correctIndex": 0,
        "explanation": "Height measures the longest downward path, with edge/node conventions varying.",
        "topic": "Trees & Binary Search Trees"
      },
      {
        "id": "qz04-q10",
        "text": "Which structure is self-balancing and maintains logarithmic height?",
        "options": [
          "AVL tree",
          "Unbalanced BST",
          "Singly linked list",
          "Stack"
        ],
        "correctIndex": 0,
        "explanation": "AVL trees rotate after updates to maintain a bounded height difference.",
        "topic": "Trees & Binary Search Trees"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-05",
    "title": "Graphs & Traversals",
    "category": "Data Structures & Algorithms",
    "difficulty": "Intermediate",
    "duration": 12,
    "description": "Graph representations, BFS, DFS and shortest-path fundamentals.",
    "questions": [
      {
        "id": "qz05-q01",
        "text": "A graph consists primarily of what?",
        "options": [
          "Vertices and edges",
          "Rows and columns",
          "Keys and values only",
          "Roots and leaves only"
        ],
        "correctIndex": 0,
        "explanation": "Vertices represent entities and edges represent relationships.",
        "topic": "Graphs & Traversals"
      },
      {
        "id": "qz05-q02",
        "text": "Which traversal explores neighbours level by level?",
        "options": [
          "BFS",
          "DFS",
          "Inorder",
          "Postorder"
        ],
        "correctIndex": 0,
        "explanation": "Breadth-first search visits vertices in increasing distance from the source.",
        "topic": "Graphs & Traversals"
      },
      {
        "id": "qz05-q03",
        "text": "Which data structure is typically used by iterative DFS?",
        "options": [
          "Stack",
          "Queue",
          "Min-heap",
          "Circular buffer only"
        ],
        "correctIndex": 0,
        "explanation": "DFS uses a stack to explore the most recently discovered vertex.",
        "topic": "Graphs & Traversals"
      },
      {
        "id": "qz05-q04",
        "text": "In an undirected graph, an edge connects what?",
        "options": [
          "Two vertices without direction",
          "A vertex to itself only",
          "A parent to a child only",
          "Two ordered lists"
        ],
        "correctIndex": 0,
        "explanation": "Undirected edges have no orientation.",
        "topic": "Graphs & Traversals"
      },
      {
        "id": "qz05-q05",
        "text": "What is the adjacency list representation?",
        "options": [
          "Each vertex stores a list of its neighbours",
          "A full n-by-n matrix only",
          "A sorted array of all paths",
          "A stack of vertices"
        ],
        "correctIndex": 0,
        "explanation": "Adjacency lists store neighbours for each vertex.",
        "topic": "Graphs & Traversals"
      },
      {
        "id": "qz05-q06",
        "text": "Which representation uses O(V²) space for V vertices?",
        "options": [
          "Adjacency matrix",
          "Adjacency list for a sparse graph",
          "Edge list",
          "Traversal queue"
        ],
        "correctIndex": 0,
        "explanation": "An adjacency matrix stores a cell for every ordered vertex pair.",
        "topic": "Graphs & Traversals"
      },
      {
        "id": "qz05-q07",
        "text": "Which algorithm finds shortest paths in an unweighted graph?",
        "options": [
          "BFS",
          "Prim",
          "Kruskal",
          "Topological sort"
        ],
        "correctIndex": 0,
        "explanation": "BFS discovers vertices in nondecreasing number of edges from the source.",
        "topic": "Graphs & Traversals"
      },
      {
        "id": "qz05-q08",
        "text": "Dijkstra’s algorithm requires which condition for its standard correctness?",
        "options": [
          "Non-negative edge weights",
          "Every edge has weight 1",
          "The graph is a tree",
          "The graph is complete"
        ],
        "correctIndex": 0,
        "explanation": "Negative edges can invalidate Dijkstra’s greedy finalisation.",
        "topic": "Graphs & Traversals"
      },
      {
        "id": "qz05-q09",
        "text": "A topological ordering is defined for which graph type?",
        "options": [
          "Directed acyclic graph",
          "Undirected complete graph",
          "Any cyclic graph",
          "Weighted tree only"
        ],
        "correctIndex": 0,
        "explanation": "A DAG admits a linear order respecting every directed edge.",
        "topic": "Graphs & Traversals"
      },
      {
        "id": "qz05-q10",
        "text": "What does a connected component represent in an undirected graph?",
        "options": [
          "A maximal set of mutually reachable vertices",
          "A single edge",
          "The shortest cycle",
          "A minimum spanning tree"
        ],
        "correctIndex": 0,
        "explanation": "Every pair of vertices in a component has a path between them.",
        "topic": "Graphs & Traversals"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-06",
    "title": "Sorting & Searching",
    "category": "Data Structures & Algorithms",
    "difficulty": "Intermediate",
    "duration": 12,
    "description": "Classic sorting algorithms, stability and search complexity.",
    "questions": [
      {
        "id": "qz06-q01",
        "text": "What is the average time complexity of merge sort?",
        "options": [
          "O(n log n)",
          "O(n²)",
          "O(log n)",
          "O(1)"
        ],
        "correctIndex": 0,
        "explanation": "Merge sort divides the input and merges sorted halves.",
        "topic": "Sorting & Searching"
      },
      {
        "id": "qz06-q02",
        "text": "Which sorting algorithm has average O(n log n) but worst O(n²) in its basic form?",
        "options": [
          "Quicksort",
          "Counting sort",
          "Merge sort",
          "Heap sort"
        ],
        "correctIndex": 0,
        "explanation": "Poor pivot choices can produce highly unbalanced partitions.",
        "topic": "Sorting & Searching"
      },
      {
        "id": "qz06-q03",
        "text": "Which algorithm repeatedly compares adjacent elements?",
        "options": [
          "Bubble sort",
          "Merge sort",
          "Binary search",
          "Counting sort"
        ],
        "correctIndex": 0,
        "explanation": "Bubble sort swaps adjacent out-of-order elements over passes.",
        "topic": "Sorting & Searching"
      },
      {
        "id": "qz06-q04",
        "text": "Which sorting algorithm is typically stable and efficient for nearly sorted small arrays?",
        "options": [
          "Insertion sort",
          "Selection sort",
          "Heap sort",
          "Shell sort in every variant"
        ],
        "correctIndex": 0,
        "explanation": "Insertion sort performs well when few elements are out of place.",
        "topic": "Sorting & Searching"
      },
      {
        "id": "qz06-q05",
        "text": "What is the time complexity of binary search?",
        "options": [
          "O(log n)",
          "O(n)",
          "O(n²)",
          "O(1) always"
        ],
        "correctIndex": 0,
        "explanation": "Each comparison halves the remaining search interval.",
        "topic": "Sorting & Searching"
      },
      {
        "id": "qz06-q06",
        "text": "Which sorting algorithm selects the minimum remaining item each pass?",
        "options": [
          "Selection sort",
          "Bubble sort",
          "Merge sort",
          "Radix sort"
        ],
        "correctIndex": 0,
        "explanation": "Selection sort finds the smallest unsorted element and places it next.",
        "topic": "Sorting & Searching"
      },
      {
        "id": "qz06-q07",
        "text": "What does a stable sorting algorithm preserve?",
        "options": [
          "Relative order of equal-key elements",
          "Original memory addresses",
          "The order of unequal values",
          "The array length only"
        ],
        "correctIndex": 0,
        "explanation": "Stability keeps equal-key records in their original relative order.",
        "topic": "Sorting & Searching"
      },
      {
        "id": "qz06-q08",
        "text": "Which algorithm is comparison-based and guarantees O(n log n) worst-case time?",
        "options": [
          "Heap sort",
          "Basic quicksort",
          "Bubble sort",
          "Insertion sort"
        ],
        "correctIndex": 0,
        "explanation": "Heap sort maintains a heap and performs n logarithmic removals.",
        "topic": "Sorting & Searching"
      },
      {
        "id": "qz06-q09",
        "text": "Counting sort is most suitable when keys are what?",
        "options": [
          "Integers in a reasonably small range",
          "Arbitrary long text strings",
          "Unbounded floating-point values",
          "Only linked-list pointers"
        ],
        "correctIndex": 0,
        "explanation": "It counts occurrences for a bounded key range.",
        "topic": "Sorting & Searching"
      },
      {
        "id": "qz06-q10",
        "text": "What is the main idea of divide and conquer?",
        "options": [
          "Split a problem, solve subproblems, combine results",
          "Try every possible answer sequentially",
          "Store all values in a queue",
          "Always choose a random pivot"
        ],
        "correctIndex": 0,
        "explanation": "Divide and conquer breaks a problem into smaller subproblems and combines solutions.",
        "topic": "Sorting & Searching"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-07",
    "title": "HTML Foundations",
    "category": "Web Development",
    "difficulty": "Beginner",
    "duration": 12,
    "description": "Semantic markup, forms, document structure and accessible HTML.",
    "questions": [
      {
        "id": "qz07-q01",
        "text": "What does HTML stand for?",
        "options": [
          "HyperText Markup Language",
          "High Transfer Machine Language",
          "Hyperlink Text Management Logic",
          "Home Tool Markup Language"
        ],
        "correctIndex": 0,
        "explanation": "HTML is the standard markup language for structuring web documents.",
        "topic": "HTML Foundations"
      },
      {
        "id": "qz07-q02",
        "text": "Which element represents the main content of a page?",
        "options": [
          "<main>",
          "<aside>",
          "<footer>",
          "<meta>"
        ],
        "correctIndex": 0,
        "explanation": "The main element identifies the dominant content of the document.",
        "topic": "HTML Foundations"
      },
      {
        "id": "qz07-q03",
        "text": "Which attribute provides alternative text for an image?",
        "options": [
          "alt",
          "title",
          "href",
          "srcset"
        ],
        "correctIndex": 0,
        "explanation": "Alt text communicates the image meaning when it cannot be seen.",
        "topic": "HTML Foundations"
      },
      {
        "id": "qz07-q04",
        "text": "Which element creates a hyperlink?",
        "options": [
          "<a>",
          "<link>",
          "<href>",
          "<navlink>"
        ],
        "correctIndex": 0,
        "explanation": "The anchor element creates hyperlinks using its href attribute.",
        "topic": "HTML Foundations"
      },
      {
        "id": "qz07-q05",
        "text": "Which input type is intended for an email address?",
        "options": [
          "email",
          "mailbox",
          "text-email",
          "address"
        ],
        "correctIndex": 0,
        "explanation": "The email input type provides email-oriented validation and input behaviour.",
        "topic": "HTML Foundations"
      },
      {
        "id": "qz07-q06",
        "text": "Which element is used for a top-level heading?",
        "options": [
          "<h1>",
          "<head>",
          "<header>",
          "<title>"
        ],
        "correctIndex": 0,
        "explanation": "h1 is the highest-level heading in the document content.",
        "topic": "HTML Foundations"
      },
      {
        "id": "qz07-q07",
        "text": "Where is page metadata such as the document title placed?",
        "options": [
          "<head>",
          "<body>",
          "<main>",
          "<footer>"
        ],
        "correctIndex": 0,
        "explanation": "The head contains metadata and resource references.",
        "topic": "HTML Foundations"
      },
      {
        "id": "qz07-q08",
        "text": "Which attribute associates a label with a form control?",
        "options": [
          "for",
          "name",
          "action",
          "method"
        ],
        "correctIndex": 0,
        "explanation": "The label for value matches the control id.",
        "topic": "HTML Foundations"
      },
      {
        "id": "qz07-q09",
        "text": "Which element represents a table row?",
        "options": [
          "<tr>",
          "<td>",
          "<th>",
          "<table-row>"
        ],
        "correctIndex": 0,
        "explanation": "The tr element defines a row in an HTML table.",
        "topic": "HTML Foundations"
      },
      {
        "id": "qz07-q10",
        "text": "What is the purpose of semantic HTML?",
        "options": [
          "Give content meaningful structure and improve accessibility",
          "Apply all page styling",
          "Replace JavaScript logic",
          "Store server-side records"
        ],
        "correctIndex": 0,
        "explanation": "Semantic elements communicate the role of content to browsers and assistive technologies.",
        "topic": "HTML Foundations"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-08",
    "title": "CSS Layout & Responsive Design",
    "category": "Web Development",
    "difficulty": "Intermediate",
    "duration": 12,
    "description": "Selectors, box model, flexbox, grid and responsive layouts.",
    "questions": [
      {
        "id": "qz08-q01",
        "text": "What does CSS stand for?",
        "options": [
          "Cascading Style Sheets",
          "Computer Style Syntax",
          "Creative Styling System",
          "Coded Sheet Structure"
        ],
        "correctIndex": 0,
        "explanation": "CSS describes the presentation of structured documents.",
        "topic": "CSS Layout & Responsive Design"
      },
      {
        "id": "qz08-q02",
        "text": "Which box-model property controls space inside an element border?",
        "options": [
          "padding",
          "margin",
          "outline",
          "gap"
        ],
        "correctIndex": 0,
        "explanation": "Padding is the inner space between content and border.",
        "topic": "CSS Layout & Responsive Design"
      },
      {
        "id": "qz08-q03",
        "text": "Which property controls space outside an element border?",
        "options": [
          "margin",
          "padding",
          "border-spacing",
          "line-height"
        ],
        "correctIndex": 0,
        "explanation": "Margin creates space around an element.",
        "topic": "CSS Layout & Responsive Design"
      },
      {
        "id": "qz08-q04",
        "text": "Which display mode is designed for one-dimensional layout?",
        "options": [
          "flex",
          "grid",
          "table-caption",
          "contents only"
        ],
        "correctIndex": 0,
        "explanation": "Flexbox arranges items along a row or column.",
        "topic": "CSS Layout & Responsive Design"
      },
      {
        "id": "qz08-q05",
        "text": "Which CSS layout system is designed for rows and columns together?",
        "options": [
          "CSS Grid",
          "Float",
          "Inline formatting",
          "Position absolute"
        ],
        "correctIndex": 0,
        "explanation": "Grid provides two-dimensional track-based layout.",
        "topic": "CSS Layout & Responsive Design"
      },
      {
        "id": "qz08-q06",
        "text": "What does box-sizing: border-box do?",
        "options": [
          "Includes padding and border in declared width and height",
          "Removes all padding",
          "Makes every element fixed width",
          "Moves border outside the viewport"
        ],
        "correctIndex": 0,
        "explanation": "The declared dimensions include content, padding and border.",
        "topic": "CSS Layout & Responsive Design"
      },
      {
        "id": "qz08-q07",
        "text": "Which at-rule is used for responsive breakpoints?",
        "options": [
          "@media",
          "@supports only",
          "@font-face",
          "@keyframes"
        ],
        "correctIndex": 0,
        "explanation": "Media queries apply styles based on viewport or device characteristics.",
        "topic": "CSS Layout & Responsive Design"
      },
      {
        "id": "qz08-q08",
        "text": "In flexbox, which property aligns items along the main axis?",
        "options": [
          "justify-content",
          "align-items",
          "flex-wrap",
          "order"
        ],
        "correctIndex": 0,
        "explanation": "justify-content distributes items along the main axis.",
        "topic": "CSS Layout & Responsive Design"
      },
      {
        "id": "qz08-q09",
        "text": "Which unit is relative to the root element font size?",
        "options": [
          "rem",
          "px",
          "vh",
          "cm"
        ],
        "correctIndex": 0,
        "explanation": "A rem is based on the root element font size.",
        "topic": "CSS Layout & Responsive Design"
      },
      {
        "id": "qz08-q10",
        "text": "What is the effect of position: sticky?",
        "options": [
          "Element behaves normally until a scroll threshold, then sticks",
          "Element is removed from document flow permanently",
          "Element is always fixed to the viewport",
          "Element becomes a flex container"
        ],
        "correctIndex": 0,
        "explanation": "Sticky positioning combines normal flow with a scroll-position constraint.",
        "topic": "CSS Layout & Responsive Design"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-09",
    "title": "JavaScript Essentials",
    "category": "Web Development",
    "difficulty": "Beginner",
    "duration": 12,
    "description": "Variables, types, functions, arrays, objects and asynchronous basics.",
    "questions": [
      {
        "id": "qz09-q01",
        "text": "Which keyword declares a block-scoped variable that can be reassigned?",
        "options": [
          "let",
          "const",
          "var only",
          "static"
        ],
        "correctIndex": 0,
        "explanation": "let declares a block-scoped binding that can be reassigned.",
        "topic": "JavaScript Essentials"
      },
      {
        "id": "qz09-q02",
        "text": "What does === check in JavaScript?",
        "options": [
          "Strict equality without type coercion",
          "Assignment",
          "Loose equality with coercion",
          "Object inheritance"
        ],
        "correctIndex": 0,
        "explanation": "Strict equality compares value and type without coercion.",
        "topic": "JavaScript Essentials"
      },
      {
        "id": "qz09-q03",
        "text": "Which array method creates a new array by transforming each element?",
        "options": [
          "map",
          "filter",
          "reduce only",
          "push"
        ],
        "correctIndex": 0,
        "explanation": "map returns a new array containing each callback result.",
        "topic": "JavaScript Essentials"
      },
      {
        "id": "qz09-q04",
        "text": "Which array method keeps elements that pass a condition?",
        "options": [
          "filter",
          "map",
          "join",
          "pop"
        ],
        "correctIndex": 0,
        "explanation": "filter returns a new array of elements whose callback is truthy.",
        "topic": "JavaScript Essentials"
      },
      {
        "id": "qz09-q05",
        "text": "What does JSON.parse do?",
        "options": [
          "Converts JSON text into a JavaScript value",
          "Converts an object to JSON text",
          "Sorts object keys",
          "Fetches a remote API"
        ],
        "correctIndex": 0,
        "explanation": "JSON.parse parses a JSON-formatted string.",
        "topic": "JavaScript Essentials"
      },
      {
        "id": "qz09-q06",
        "text": "Which syntax creates an arrow function?",
        "options": [
          "const add = (a, b) => a + b;",
          "function => add(a,b)",
          "arrow add(a,b)",
          "const add -> function"
        ],
        "correctIndex": 0,
        "explanation": "The arrow token => defines an arrow function.",
        "topic": "JavaScript Essentials"
      },
      {
        "id": "qz09-q07",
        "text": "What does a Promise represent?",
        "options": [
          "A value that may be available now, later, or never",
          "A synchronous loop",
          "A DOM element",
          "A CSS animation"
        ],
        "correctIndex": 0,
        "explanation": "Promises represent the eventual completion or failure of asynchronous work.",
        "topic": "JavaScript Essentials"
      },
      {
        "id": "qz09-q08",
        "text": "Which statement handles an exception?",
        "options": [
          "try...catch",
          "if...else",
          "for...of",
          "switch...case"
        ],
        "correctIndex": 0,
        "explanation": "try/catch handles exceptions thrown during execution.",
        "topic": "JavaScript Essentials"
      },
      {
        "id": "qz09-q09",
        "text": "What does Array.isArray(value) return?",
        "options": [
          "Whether value is an array",
          "The array length",
          "The first element",
          "Whether the array is empty"
        ],
        "correctIndex": 0,
        "explanation": "Array.isArray reliably checks whether a value is an array.",
        "topic": "JavaScript Essentials"
      },
      {
        "id": "qz09-q10",
        "text": "What is the purpose of addEventListener?",
        "options": [
          "Register an event handler",
          "Create a CSS selector",
          "Fetch JSON automatically",
          "Declare a class"
        ],
        "correctIndex": 0,
        "explanation": "It registers a function to run when a specified event occurs.",
        "topic": "JavaScript Essentials"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-10",
    "title": "React Fundamentals",
    "category": "Web Development",
    "difficulty": "Intermediate",
    "duration": 12,
    "description": "Components, props, state, effects, keys and rendering patterns.",
    "questions": [
      {
        "id": "qz10-q01",
        "text": "What is a React component?",
        "options": [
          "A reusable unit that returns UI",
          "A database table",
          "A CSS selector",
          "A browser event"
        ],
        "correctIndex": 0,
        "explanation": "Components encapsulate reusable interface logic and markup.",
        "topic": "React Fundamentals"
      },
      {
        "id": "qz10-q02",
        "text": "What are props used for?",
        "options": [
          "Pass data from a parent to a child component",
          "Store global browser cookies",
          "Replace all state",
          "Perform database migrations"
        ],
        "correctIndex": 0,
        "explanation": "Props are inputs supplied by a parent component.",
        "topic": "React Fundamentals"
      },
      {
        "id": "qz10-q03",
        "text": "Which hook manages local component state?",
        "options": [
          "useState",
          "useEffect",
          "useMemo",
          "useRef only"
        ],
        "correctIndex": 0,
        "explanation": "useState provides a state value and setter.",
        "topic": "React Fundamentals"
      },
      {
        "id": "qz10-q04",
        "text": "When does useEffect commonly run with an empty dependency array?",
        "options": [
          "After the component mounts",
          "Before every render",
          "Only when the browser closes",
          "After every keystroke"
        ],
        "correctIndex": 0,
        "explanation": "An empty dependency array schedules the effect after the initial mount.",
        "topic": "React Fundamentals"
      },
      {
        "id": "qz10-q05",
        "text": "Why should list items have stable keys?",
        "options": [
          "Help React identify items across updates",
          "Make text bold",
          "Enable CSS Grid",
          "Prevent all rerenders"
        ],
        "correctIndex": 0,
        "explanation": "Keys help React match elements when lists change.",
        "topic": "React Fundamentals"
      },
      {
        "id": "qz10-q06",
        "text": "What is a controlled input?",
        "options": [
          "An input whose value is driven by React state",
          "An input without a label",
          "An input styled with CSS",
          "An input that cannot be edited"
        ],
        "correctIndex": 0,
        "explanation": "React state is the source of truth for its displayed value.",
        "topic": "React Fundamentals"
      },
      {
        "id": "qz10-q07",
        "text": "What does lifting state up mean?",
        "options": [
          "Moving shared state to a common ancestor",
          "Moving CSS into HTML",
          "Deleting component state",
          "Using localStorage for every value"
        ],
        "correctIndex": 0,
        "explanation": "A common parent owns state needed by multiple child components.",
        "topic": "React Fundamentals"
      },
      {
        "id": "qz10-q08",
        "text": "What is Context commonly used for?",
        "options": [
          "Sharing values across a component tree without passing props at every level",
          "Replacing the DOM",
          "Writing SQL queries",
          "Creating CSS animations"
        ],
        "correctIndex": 0,
        "explanation": "Context provides values to descendant components.",
        "topic": "React Fundamentals"
      },
      {
        "id": "qz10-q09",
        "text": "Why should state arrays be updated immutably?",
        "options": [
          "React can detect a new reference and updates remain predictable",
          "Arrays cannot be changed otherwise",
          "It automatically saves to a database",
          "It prevents all errors"
        ],
        "correctIndex": 0,
        "explanation": "Creating a new array avoids mutating existing state.",
        "topic": "React Fundamentals"
      },
      {
        "id": "qz10-q10",
        "text": "What is the purpose of React Router?",
        "options": [
          "Client-side navigation between views",
          "Managing SQL indexes",
          "Styling components",
          "Compiling JSX"
        ],
        "correctIndex": 0,
        "explanation": "A routing library maps URL paths to application views.",
        "topic": "React Fundamentals"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-11",
    "title": "DBMS & SQL",
    "category": "Computer Science",
    "difficulty": "Intermediate",
    "duration": 12,
    "description": "Relational databases, SQL queries, keys, joins and transactions.",
    "questions": [
      {
        "id": "qz11-q01",
        "text": "What does DBMS stand for?",
        "options": [
          "Database Management System",
          "Data Backup Memory Store",
          "Digital Base Mapping Service",
          "Database Machine Syntax"
        ],
        "correctIndex": 0,
        "explanation": "A DBMS manages database storage, querying and administration.",
        "topic": "DBMS & SQL"
      },
      {
        "id": "qz11-q02",
        "text": "Which key uniquely identifies a row in a table?",
        "options": [
          "Primary key",
          "Foreign key",
          "Candidate attribute only",
          "Duplicate key"
        ],
        "correctIndex": 0,
        "explanation": "A primary key uniquely identifies each row and cannot be null.",
        "topic": "DBMS & SQL"
      },
      {
        "id": "qz11-q03",
        "text": "What is a foreign key used for?",
        "options": [
          "Reference a key in another or the same table",
          "Encrypt a column",
          "Sort rows automatically",
          "Create a backup"
        ],
        "correctIndex": 0,
        "explanation": "Foreign keys enforce referential relationships between records.",
        "topic": "DBMS & SQL"
      },
      {
        "id": "qz11-q04",
        "text": "Which SQL command retrieves rows?",
        "options": [
          "SELECT",
          "UPDATE",
          "DELETE",
          "ALTER"
        ],
        "correctIndex": 0,
        "explanation": "SELECT queries data from one or more tables.",
        "topic": "DBMS & SQL"
      },
      {
        "id": "qz11-q05",
        "text": "Which clause filters rows before grouping?",
        "options": [
          "WHERE",
          "HAVING",
          "ORDER BY",
          "LIMIT"
        ],
        "correctIndex": 0,
        "explanation": "WHERE filters individual rows before grouping and aggregation.",
        "topic": "DBMS & SQL"
      },
      {
        "id": "qz11-q06",
        "text": "Which clause filters groups after aggregation?",
        "options": [
          "HAVING",
          "WHERE",
          "FROM",
          "JOIN"
        ],
        "correctIndex": 0,
        "explanation": "HAVING applies conditions to grouped results.",
        "topic": "DBMS & SQL"
      },
      {
        "id": "qz11-q07",
        "text": "What does an INNER JOIN return?",
        "options": [
          "Rows with matching join values in both inputs",
          "All rows from the left input",
          "All rows from both inputs regardless of match",
          "Only duplicate columns"
        ],
        "correctIndex": 0,
        "explanation": "INNER JOIN returns records that satisfy the join condition.",
        "topic": "DBMS & SQL"
      },
      {
        "id": "qz11-q08",
        "text": "What is the purpose of normalization?",
        "options": [
          "Reduce redundancy and update anomalies",
          "Make every query slower",
          "Remove all primary keys",
          "Store images only"
        ],
        "correctIndex": 0,
        "explanation": "Normalization structures relations to reduce undesirable dependencies and anomalies.",
        "topic": "DBMS & SQL"
      },
      {
        "id": "qz11-q09",
        "text": "Which ACID property means a transaction is all-or-nothing?",
        "options": [
          "Atomicity",
          "Consistency",
          "Isolation",
          "Durability"
        ],
        "correctIndex": 0,
        "explanation": "Atomicity ensures all transaction operations succeed or none are applied.",
        "topic": "DBMS & SQL"
      },
      {
        "id": "qz11-q10",
        "text": "Which SQL statement adds a new row?",
        "options": [
          "INSERT",
          "CREATE",
          "ALTER",
          "GRANT"
        ],
        "correctIndex": 0,
        "explanation": "INSERT adds new records to a table.",
        "topic": "DBMS & SQL"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-12",
    "title": "Operating Systems",
    "category": "Computer Science",
    "difficulty": "Intermediate",
    "duration": 12,
    "description": "Processes, threads, scheduling, memory and deadlocks.",
    "questions": [
      {
        "id": "qz12-q01",
        "text": "What is a process?",
        "options": [
          "A program in execution",
          "A source-code comment",
          "A CPU register",
          "A file extension"
        ],
        "correctIndex": 0,
        "explanation": "A process is an executing program with its own execution context.",
        "topic": "Operating Systems"
      },
      {
        "id": "qz12-q02",
        "text": "What is a thread?",
        "options": [
          "A unit of execution within a process",
          "A separate hard disk",
          "A database index",
          "A network protocol"
        ],
        "correctIndex": 0,
        "explanation": "Threads are execution paths that share process resources.",
        "topic": "Operating Systems"
      },
      {
        "id": "qz12-q03",
        "text": "Which scheduler selects a process from the ready queue for CPU execution?",
        "options": [
          "CPU scheduler",
          "Long-term storage manager",
          "File allocator",
          "Page replacement policy"
        ],
        "correctIndex": 0,
        "explanation": "The short-term scheduler chooses the next ready process.",
        "topic": "Operating Systems"
      },
      {
        "id": "qz12-q04",
        "text": "What is a context switch?",
        "options": [
          "Saving one execution state and loading another",
          "Changing a file name",
          "Formatting memory permanently",
          "Compiling source code"
        ],
        "correctIndex": 0,
        "explanation": "The OS switches the CPU from one process or thread to another.",
        "topic": "Operating Systems"
      },
      {
        "id": "qz12-q05",
        "text": "Which memory management technique divides memory into fixed-size blocks?",
        "options": [
          "Paging",
          "Segmentation only",
          "Spooling",
          "Polling"
        ],
        "correctIndex": 0,
        "explanation": "Paging divides virtual memory into pages and physical memory into frames.",
        "topic": "Operating Systems"
      },
      {
        "id": "qz12-q06",
        "text": "What is a page fault?",
        "options": [
          "A referenced page is not currently in physical memory",
          "A CPU arithmetic error",
          "A failed login",
          "A disk is full"
        ],
        "correctIndex": 0,
        "explanation": "A page fault occurs when a process accesses a page that must be brought into memory.",
        "topic": "Operating Systems"
      },
      {
        "id": "qz12-q07",
        "text": "Which condition is one of the Coffman deadlock conditions?",
        "options": [
          "Circular wait",
          "Unlimited resources",
          "Preemption always available",
          "No mutual exclusion"
        ],
        "correctIndex": 0,
        "explanation": "Circular wait is one of the four necessary deadlock conditions.",
        "topic": "Operating Systems"
      },
      {
        "id": "qz12-q08",
        "text": "What does FIFO page replacement evict?",
        "options": [
          "The page that has been in memory longest",
          "The most recently used page",
          "The smallest page number",
          "A random process"
        ],
        "correctIndex": 0,
        "explanation": "FIFO replaces the page that entered memory earliest.",
        "topic": "Operating Systems"
      },
      {
        "id": "qz12-q09",
        "text": "What is a critical section?",
        "options": [
          "Code that accesses shared resources and needs controlled access",
          "A program entry point",
          "A disk partition",
          "A scheduling queue"
        ],
        "correctIndex": 0,
        "explanation": "Critical sections must be protected to prevent race conditions.",
        "topic": "Operating Systems"
      },
      {
        "id": "qz12-q10",
        "text": "Which mechanism can provide mutual exclusion?",
        "options": [
          "Mutex lock",
          "DNS lookup",
          "Page table",
          "Round-robin quantum"
        ],
        "correctIndex": 0,
        "explanation": "A mutex allows only one thread at a time into a protected section.",
        "topic": "Operating Systems"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-13",
    "title": "Computer Networks",
    "category": "Computer Science",
    "difficulty": "Intermediate",
    "duration": 12,
    "description": "Network layers, addressing, routing and common protocols.",
    "questions": [
      {
        "id": "qz13-q01",
        "text": "What does IP stand for in networking?",
        "options": [
          "Internet Protocol",
          "Internal Process",
          "Interface Program",
          "Internet Provider"
        ],
        "correctIndex": 0,
        "explanation": "IP provides addressing and routing of packets between networks.",
        "topic": "Computer Networks"
      },
      {
        "id": "qz13-q02",
        "text": "Which layer of the OSI model is responsible for routing?",
        "options": [
          "Network layer",
          "Physical layer",
          "Presentation layer",
          "Session layer"
        ],
        "correctIndex": 0,
        "explanation": "The network layer handles logical addressing and routing.",
        "topic": "Computer Networks"
      },
      {
        "id": "qz13-q03",
        "text": "Which protocol translates domain names to IP addresses?",
        "options": [
          "DNS",
          "DHCP",
          "FTP",
          "SMTP"
        ],
        "correctIndex": 0,
        "explanation": "DNS resolves domain names to resource records, commonly IP addresses.",
        "topic": "Computer Networks"
      },
      {
        "id": "qz13-q04",
        "text": "Which protocol automatically leases IP configuration to clients?",
        "options": [
          "DHCP",
          "HTTP",
          "SSH",
          "SNMP"
        ],
        "correctIndex": 0,
        "explanation": "DHCP assigns IP addresses and related network configuration.",
        "topic": "Computer Networks"
      },
      {
        "id": "qz13-q05",
        "text": "What is the usual role of a router?",
        "options": [
          "Forward packets between networks",
          "Connect only USB devices",
          "Render web pages",
          "Store application passwords"
        ],
        "correctIndex": 0,
        "explanation": "Routers forward packets based on network-layer addressing.",
        "topic": "Computer Networks"
      },
      {
        "id": "qz13-q06",
        "text": "Which transport protocol is connection-oriented?",
        "options": [
          "TCP",
          "UDP",
          "IP",
          "ARP"
        ],
        "correctIndex": 0,
        "explanation": "TCP establishes a connection and provides reliable ordered delivery.",
        "topic": "Computer Networks"
      },
      {
        "id": "qz13-q07",
        "text": "Which transport protocol has lower overhead and no built-in delivery guarantee?",
        "options": [
          "UDP",
          "TCP",
          "TLS",
          "HTTP"
        ],
        "correctIndex": 0,
        "explanation": "UDP is connectionless and does not guarantee delivery or ordering.",
        "topic": "Computer Networks"
      },
      {
        "id": "qz13-q08",
        "text": "What does a subnet mask identify?",
        "options": [
          "Network and host portions of an IPv4 address",
          "The Wi-Fi password",
          "The DNS server software",
          "The physical cable type"
        ],
        "correctIndex": 0,
        "explanation": "A subnet mask marks which address bits represent the network prefix.",
        "topic": "Computer Networks"
      },
      {
        "id": "qz13-q09",
        "text": "Which device primarily operates at the data-link layer to forward frames by MAC address?",
        "options": [
          "Switch",
          "Router",
          "Repeater only",
          "Modem only"
        ],
        "correctIndex": 0,
        "explanation": "A Layer 2 switch learns MAC addresses and forwards Ethernet frames.",
        "topic": "Computer Networks"
      },
      {
        "id": "qz13-q10",
        "text": "What is the purpose of HTTPS?",
        "options": [
          "HTTP communication protected with TLS",
          "Faster DNS resolution",
          "Automatic IP allocation",
          "Wireless channel selection"
        ],
        "correctIndex": 0,
        "explanation": "HTTPS protects HTTP traffic using TLS encryption and authentication.",
        "topic": "Computer Networks"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-14",
    "title": "Object-Oriented Programming",
    "category": "Computer Science",
    "difficulty": "Beginner",
    "duration": 12,
    "description": "Classes, objects, encapsulation, inheritance and polymorphism.",
    "questions": [
      {
        "id": "qz14-q01",
        "text": "What is a class?",
        "options": [
          "A blueprint for creating objects",
          "A running database query",
          "A network packet",
          "A CSS property"
        ],
        "correctIndex": 0,
        "explanation": "A class defines the data and behaviour its objects can have.",
        "topic": "Object-Oriented Programming"
      },
      {
        "id": "qz14-q02",
        "text": "What is an object?",
        "options": [
          "An instance of a class",
          "A method signature only",
          "A compiler warning",
          "A package manager"
        ],
        "correctIndex": 0,
        "explanation": "An object is a concrete instance created from a class.",
        "topic": "Object-Oriented Programming"
      },
      {
        "id": "qz14-q03",
        "text": "Which OOP concept bundles data and methods while controlling access?",
        "options": [
          "Encapsulation",
          "Inheritance",
          "Polymorphism",
          "Compilation"
        ],
        "correctIndex": 0,
        "explanation": "Encapsulation groups state and behaviour and controls access to internal details.",
        "topic": "Object-Oriented Programming"
      },
      {
        "id": "qz14-q04",
        "text": "What is inheritance?",
        "options": [
          "A class deriving features from another class",
          "A function calling itself",
          "A variable changing type",
          "A database join"
        ],
        "correctIndex": 0,
        "explanation": "Inheritance allows a subclass to reuse and specialise a superclass.",
        "topic": "Object-Oriented Programming"
      },
      {
        "id": "qz14-q05",
        "text": "What is polymorphism?",
        "options": [
          "One interface with multiple possible implementations",
          "A class with no methods",
          "A variable with one fixed value",
          "A private constructor only"
        ],
        "correctIndex": 0,
        "explanation": "Polymorphism allows the same operation to behave differently for different types.",
        "topic": "Object-Oriented Programming"
      },
      {
        "id": "qz14-q06",
        "text": "Which keyword commonly refers to the current object in Java?",
        "options": [
          "this",
          "super",
          "static",
          "new"
        ],
        "correctIndex": 0,
        "explanation": "this refers to the current instance.",
        "topic": "Object-Oriented Programming"
      },
      {
        "id": "qz14-q07",
        "text": "What is method overloading?",
        "options": [
          "Same method name with different parameter lists",
          "Same method body copied to all classes",
          "A child replacing a parent method",
          "A method with no return type"
        ],
        "correctIndex": 0,
        "explanation": "Overloaded methods share a name but differ in parameter signatures.",
        "topic": "Object-Oriented Programming"
      },
      {
        "id": "qz14-q08",
        "text": "What is method overriding?",
        "options": [
          "A subclass provides a new implementation of an inherited method",
          "Two methods differ only by local variable names",
          "A method calls itself",
          "A constructor is deleted"
        ],
        "correctIndex": 0,
        "explanation": "Overriding replaces inherited behaviour for a subclass.",
        "topic": "Object-Oriented Programming"
      },
      {
        "id": "qz14-q09",
        "text": "What is an abstract class used for?",
        "options": [
          "Provide a base type that may include abstract and concrete methods",
          "Create objects without constructors only",
          "Store global variables",
          "Replace every interface"
        ],
        "correctIndex": 0,
        "explanation": "Abstract classes define shared structure while leaving some behaviour to subclasses.",
        "topic": "Object-Oriented Programming"
      },
      {
        "id": "qz14-q10",
        "text": "Which access modifier generally restricts a member to its declaring class in Java?",
        "options": [
          "private",
          "public",
          "protected",
          "default package access"
        ],
        "correctIndex": 0,
        "explanation": "private members are accessible within their declaring class.",
        "topic": "Object-Oriented Programming"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-15",
    "title": "Quantitative Aptitude",
    "category": "Aptitude",
    "difficulty": "Beginner",
    "duration": 12,
    "description": "Percentages, ratios, averages, interest and basic arithmetic.",
    "questions": [
      {
        "id": "qz15-q01",
        "text": "What is 20% of 250?",
        "options": [
          "50",
          "25",
          "40",
          "75"
        ],
        "correctIndex": 0,
        "explanation": "0.20 × 250 = 50.",
        "topic": "Quantitative Aptitude"
      },
      {
        "id": "qz15-q02",
        "text": "A ratio is 2:3 and the total is 25. What is the smaller share?",
        "options": [
          "10",
          "15",
          "5",
          "12"
        ],
        "correctIndex": 0,
        "explanation": "There are 5 total parts; each part is 5, so the smaller share is 10.",
        "topic": "Quantitative Aptitude"
      },
      {
        "id": "qz15-q03",
        "text": "What is the average of 6, 8 and 10?",
        "options": [
          "8",
          "7",
          "9",
          "24"
        ],
        "correctIndex": 0,
        "explanation": "The sum is 24 and 24 divided by 3 is 8.",
        "topic": "Quantitative Aptitude"
      },
      {
        "id": "qz15-q04",
        "text": "A product costs 800 and is discounted by 10%. What is the sale price?",
        "options": [
          "720",
          "700",
          "780",
          "880"
        ],
        "correctIndex": 0,
        "explanation": "Ten percent of 800 is 80; 800 − 80 = 720.",
        "topic": "Quantitative Aptitude"
      },
      {
        "id": "qz15-q05",
        "text": "If a car travels 150 km in 3 hours, what is its average speed?",
        "options": [
          "50 km/h",
          "45 km/h",
          "60 km/h",
          "75 km/h"
        ],
        "correctIndex": 0,
        "explanation": "Average speed is distance divided by time: 150 ÷ 3 = 50.",
        "topic": "Quantitative Aptitude"
      },
      {
        "id": "qz15-q06",
        "text": "What is the simple interest on 1,000 at 5% per year for 2 years?",
        "options": [
          "100",
          "50",
          "150",
          "200"
        ],
        "correctIndex": 0,
        "explanation": "SI = PRT/100 = 1000×5×2/100 = 100.",
        "topic": "Quantitative Aptitude"
      },
      {
        "id": "qz15-q07",
        "text": "A number increases from 80 to 100. What is the percentage increase?",
        "options": [
          "25%",
          "20%",
          "15%",
          "30%"
        ],
        "correctIndex": 0,
        "explanation": "The increase is 20; 20/80 × 100 = 25%.",
        "topic": "Quantitative Aptitude"
      },
      {
        "id": "qz15-q08",
        "text": "If 5 workers finish a job in 8 days, how many worker-days are required?",
        "options": [
          "40",
          "13",
          "8",
          "5"
        ],
        "correctIndex": 0,
        "explanation": "Total work at the same rate is 5 × 8 = 40 worker-days.",
        "topic": "Quantitative Aptitude"
      },
      {
        "id": "qz15-q09",
        "text": "What is the least common multiple of 6 and 8?",
        "options": [
          "24",
          "12",
          "48",
          "14"
        ],
        "correctIndex": 0,
        "explanation": "The smallest positive number divisible by both 6 and 8 is 24.",
        "topic": "Quantitative Aptitude"
      },
      {
        "id": "qz15-q10",
        "text": "A train covers 300 m in 15 seconds. What is its speed in m/s?",
        "options": [
          "20",
          "15",
          "25",
          "30"
        ],
        "correctIndex": 0,
        "explanation": "Speed = 300 ÷ 15 = 20 metres per second.",
        "topic": "Quantitative Aptitude"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-16",
    "title": "Logical Reasoning",
    "category": "Aptitude",
    "difficulty": "Intermediate",
    "duration": 12,
    "description": "Sequences, syllogisms, directions and pattern recognition.",
    "questions": [
      {
        "id": "qz16-q01",
        "text": "Find the next number: 2, 4, 8, 16, __.",
        "options": [
          "32",
          "24",
          "20",
          "30"
        ],
        "correctIndex": 0,
        "explanation": "Each term is multiplied by 2.",
        "topic": "Logical Reasoning"
      },
      {
        "id": "qz16-q02",
        "text": "Find the odd one out: Square, Triangle, Circle, Cube.",
        "options": [
          "Cube",
          "Square",
          "Triangle",
          "Circle"
        ],
        "correctIndex": 0,
        "explanation": "Cube is three-dimensional; the others are two-dimensional shapes.",
        "topic": "Logical Reasoning"
      },
      {
        "id": "qz16-q03",
        "text": "If all roses are flowers and some flowers fade quickly, which statement must be true?",
        "options": [
          "All roses are flowers",
          "All roses fade quickly",
          "No flowers are roses",
          "Some roses are not flowers"
        ],
        "correctIndex": 0,
        "explanation": "The first statement directly establishes that every rose is a flower.",
        "topic": "Logical Reasoning"
      },
      {
        "id": "qz16-q04",
        "text": "A person faces north, turns right, then right again. Which direction are they facing?",
        "options": [
          "South",
          "East",
          "West",
          "North"
        ],
        "correctIndex": 0,
        "explanation": "A right turn from north faces east; another right turn faces south.",
        "topic": "Logical Reasoning"
      },
      {
        "id": "qz16-q05",
        "text": "Complete the sequence: A, C, E, G, __.",
        "options": [
          "I",
          "H",
          "J",
          "K"
        ],
        "correctIndex": 0,
        "explanation": "The sequence skips one letter each time.",
        "topic": "Logical Reasoning"
      },
      {
        "id": "qz16-q06",
        "text": "If MONDAY is coded as NPOEBZ by shifting each letter forward by one, how is CAT coded?",
        "options": [
          "DBU",
          "CBU",
          "DBT",
          "EBU"
        ],
        "correctIndex": 0,
        "explanation": "C→D, A→B and T→U.",
        "topic": "Logical Reasoning"
      },
      {
        "id": "qz16-q07",
        "text": "Which number does not belong: 3, 5, 7, 9, 11?",
        "options": [
          "9",
          "3",
          "5",
          "7"
        ],
        "correctIndex": 0,
        "explanation": "9 is composite; the others are prime numbers.",
        "topic": "Logical Reasoning"
      },
      {
        "id": "qz16-q08",
        "text": "A is taller than B, and B is taller than C. Who is shortest?",
        "options": [
          "C",
          "A",
          "B",
          "Cannot be determined"
        ],
        "correctIndex": 0,
        "explanation": "The order is A > B > C.",
        "topic": "Logical Reasoning"
      },
      {
        "id": "qz16-q09",
        "text": "If yesterday was Monday, what day is tomorrow?",
        "options": [
          "Wednesday",
          "Tuesday",
          "Thursday",
          "Sunday"
        ],
        "correctIndex": 0,
        "explanation": "Yesterday Monday means today Tuesday and tomorrow Wednesday.",
        "topic": "Logical Reasoning"
      },
      {
        "id": "qz16-q10",
        "text": "Complete the analogy: Book : Reading :: Fork : __.",
        "options": [
          "Eating",
          "Writing",
          "Drawing",
          "Listening"
        ],
        "correctIndex": 0,
        "explanation": "A book is used for reading; a fork is used for eating.",
        "topic": "Logical Reasoning"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  },
  {
    "id": "quizora-core-17",
    "title": "Verbal Ability",
    "category": "Aptitude",
    "difficulty": "Beginner",
    "duration": 12,
    "description": "Vocabulary, grammar, sentence correction and comprehension basics.",
    "questions": [
      {
        "id": "qz17-q01",
        "text": "Choose the synonym of “concise”.",
        "options": [
          "Brief",
          "Lengthy",
          "Unclear",
          "Delayed"
        ],
        "correctIndex": 0,
        "explanation": "Concise means expressing much in few words; brief is a close synonym.",
        "topic": "Verbal Ability"
      },
      {
        "id": "qz17-q02",
        "text": "Choose the antonym of “expand”.",
        "options": [
          "Contract",
          "Enlarge",
          "Extend",
          "Increase"
        ],
        "correctIndex": 0,
        "explanation": "Contract means to become smaller, the opposite of expand.",
        "topic": "Verbal Ability"
      },
      {
        "id": "qz17-q03",
        "text": "Choose the grammatically correct sentence.",
        "options": [
          "She has completed her work.",
          "She have completed her work.",
          "She completing her work.",
          "She has complete her work."
        ],
        "correctIndex": 0,
        "explanation": "The singular subject she takes has, followed by the past participle completed.",
        "topic": "Verbal Ability"
      },
      {
        "id": "qz17-q04",
        "text": "Fill in the blank: Neither of the answers __ correct.",
        "options": [
          "is",
          "are",
          "were",
          "be"
        ],
        "correctIndex": 0,
        "explanation": "Neither is treated as singular in standard formal usage.",
        "topic": "Verbal Ability"
      },
      {
        "id": "qz17-q05",
        "text": "Choose the correctly spelled word.",
        "options": [
          "Accommodation",
          "Accomodation",
          "Acommodation",
          "Accommadation"
        ],
        "correctIndex": 0,
        "explanation": "Accommodation has double c and double m.",
        "topic": "Verbal Ability"
      },
      {
        "id": "qz17-q06",
        "text": "What is the plural of “analysis”?",
        "options": [
          "Analyses",
          "Analysises",
          "Analysis",
          "Analysies"
        ],
        "correctIndex": 0,
        "explanation": "Analysis changes to analyses in the plural.",
        "topic": "Verbal Ability"
      },
      {
        "id": "qz17-q07",
        "text": "Choose the best meaning of “mitigate”.",
        "options": [
          "Make less severe",
          "Make larger",
          "Ignore completely",
          "Predict exactly"
        ],
        "correctIndex": 0,
        "explanation": "To mitigate is to reduce the severity or impact of something.",
        "topic": "Verbal Ability"
      },
      {
        "id": "qz17-q08",
        "text": "Identify the verb in: “The students prepared carefully.”",
        "options": [
          "prepared",
          "students",
          "carefully",
          "the"
        ],
        "correctIndex": 0,
        "explanation": "Prepared is the action verb in the sentence.",
        "topic": "Verbal Ability"
      },
      {
        "id": "qz17-q09",
        "text": "Choose the correct article: She is __ honest person.",
        "options": [
          "an",
          "a",
          "the only",
          "no article"
        ],
        "correctIndex": 0,
        "explanation": "Honest begins with a vowel sound, so an is used.",
        "topic": "Verbal Ability"
      },
      {
        "id": "qz17-q10",
        "text": "Choose the sentence with correct subject-verb agreement.",
        "options": [
          "The list of items is on the desk.",
          "The list of items are on the desk.",
          "The list of items were on the desk.",
          "The list of items be on the desk."
        ],
        "correctIndex": 0,
        "explanation": "The subject is the singular noun list, so the verb is is correct.",
        "topic": "Verbal Ability"
      }
    ],
    "source": "QUIZORA curated question bank",
    "isSystem": true
  }
];
