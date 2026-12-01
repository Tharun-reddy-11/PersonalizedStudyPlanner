from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# Grounded Academic Knowledge Base compiled from standard engineering curricula
# and peer-reviewed educational resources across Computer Science & Engineering.
ACADEMIC_KNOWLEDGE_BASE = [
    {
        "title": "Search Algorithms & State Space Search",
        "course": "Artificial Intelligence (AI301)",
        "source": "AI301 Core Curriculum: Informed & Uninformed Search Strategies",
        "text": (
            "State space search systematically navigates graph configurations from an initial state to a goal state. "
            "Breadth-First Search (BFS) traverses layer-by-layer using a FIFO queue, guaranteeing the optimal path when "
            "edge costs are uniform, with O(b^d) time and memory complexity. Depth-First Search (DFS) uses a LIFO stack, "
            "consuming linear O(b*m) space but risking infinite paths without loop checking. A* Search uses an evaluation "
            "function f(n) = g(n) + h(n), where g(n) is the exact path cost from start to node n, and h(n) is an admissible, "
            "consistent heuristic that never overestimates the true remaining cost, guaranteeing completeness and optimality."
        ),
        "key_definitions": [
            "Admissibility: Heuristic property where h(n) <= h*(n) for all nodes n, guaranteeing A* tree-search optimality.",
            "Consistency (Monotonicity): Triangle inequality condition h(n) <= c(n, a, n') + h(n'), ensuring graph-search optimality.",
            "Branching Factor (b): Average number of successor states generated per expanded node."
        ],
        "example": "In GPS route planning, straight-line Euclidean distance serves as an admissible heuristic to guide A* search towards the destination."
    },
    {
        "title": "Adversarial Search & Game Playing",
        "course": "Artificial Intelligence (AI301)",
        "source": "AI301 Core Curriculum: Minimax & Alpha-Beta Pruning",
        "text": (
            "Adversarial search computes optimal moves in competitive multi-agent environments under deterministic, full-information "
            "conditions. The Minimax algorithm recursively computes terminal utility values by maximizing choices for the player "
            "and minimizing choices for the opponent. To mitigate exponential search depth (O(b^d)), Alpha-Beta Pruning maintains "
            "two bounds: alpha (highest score MAX can guarantee) and beta (lowest score MIN can guarantee). When alpha >= beta, "
            "the remaining child branches are safely pruned without altering the final minimax decision."
        ),
        "key_definitions": [
            "Minimax Principle: Minimizing the maximum possible loss in a zero-sum game.",
            "Alpha Cutoff: Pruning branch when current node value is strictly worse than MAX's established lower bound.",
            "Evaluation Function: Heuristic scoring function estimating board advantage when search cannot reach terminal states."
        ],
        "example": "In chess engines, alpha-beta pruning evaluates millions fewer board positions, allowing deeper lookahead depth within tournament time limits."
    },
    {
        "title": "Bayes Theorem & Conditional Probability",
        "course": "Probability, Statistics & Stochastic Processes (MA201)",
        "source": "MA201 Core Curriculum: Bayesian Inference & Random Variables",
        "text": (
            "Bayes Theorem formalizes the mathematical update of an initial belief in response to newly observed evidence: "
            "P(A|B) = [P(B|A) * P(A)] / P(B). Here, P(A) is the prior probability of hypothesis A, P(B|A) is the likelihood "
            "of observing evidence B given hypothesis A, P(B) is the marginal evidence normalizing constant, and P(A|B) is the "
            "posterior probability. In probabilistic machine learning, Naive Bayes assumes conditional feature independence "
            "given the class label to compute Maximum A Posteriori (MAP) classification."
        ),
        "key_definitions": [
            "Prior Probability P(A): Baseline degree of belief before observing new evidence.",
            "Likelihood P(B|A): Probability of observing the empirical evidence given hypothesis A.",
            "Posterior Probability P(A|B): Revised probability of the hypothesis after observing evidence B."
        ],
        "example": "In medical screening, Bayes Theorem calculates the true probability of a disease given a positive test result, factoring in test sensitivity and disease prevalence."
    },
    {
        "title": "Linear Algebra: Eigenvalues, Eigenvectors & SVD",
        "course": "Engineering Mathematics I & II (MA101/MA102)",
        "source": "MA101/102 Core Curriculum: Matrix Transformations & Decompositions",
        "text": (
            "Linear algebra provides the mathematical backbone for geometric transformations, dimensionality reduction, and ML. "
            "For a square matrix A, an eigenvector v and eigenvalue lambda satisfy A * v = lambda * v, where det(A - lambda * I) = 0. "
            "Eigen decomposition diagonalizes symmetric matrices into A = Q * Lambda * Q^T. For arbitrary rectangular matrices, "
            "Singular Value Decomposition (SVD) factors A = U * Sigma * V^T, decomposing data into orthonormal spatial directions "
            "and singular values, serving as the mathematical foundation for Principal Component Analysis (PCA)."
        ),
        "key_definitions": [
            "Eigenvector: Non-zero vector whose direction remains invariant under linear transformation A.",
            "Singular Values: Square roots of the eigenvalues of A^T * A, measuring data variance along principal axes.",
            "Orthogonality: Vectors u and v satisfy u^T * v = 0, representing perpendicular axes in inner product spaces."
        ],
        "example": "Principal Component Analysis (PCA) projects high-dimensional gene expression data onto the top eigenvectors of the covariance matrix."
    },
    {
        "title": "Linear Regression & Regularization",
        "course": "Machine Learning Foundations (ML301)",
        "source": "ML301 Core Curriculum: Supervised Parametric Models",
        "text": (
            "Linear regression models a continuous response variable y as a linear combination of input features X and weights w: "
            "y = w^T * X + b. Ordinary Least Squares (OLS) minimizes the Residual Sum of Squares (RSS). When features are collinear "
            "or high-dimensional, OLS suffers high variance. Ridge regression applies an L2 penalty (lambda * ||w||_2^2), shrinking "
            "weights towards zero without eliminating them. Lasso regression applies an L1 penalty (lambda * ||w||_1), driving "
            "uninformative feature weights to exact zero for automatic feature selection. ElasticNet combines both penalties."
        ),
        "key_definitions": [
            "Ordinary Least Squares: Closed-form parameter estimator w = (X^T * X)^(-1) * X^T * y.",
            "L2 Regularization (Ridge): Penalty term reducing parameter variance without enforcing sparsity.",
            "L1 Regularization (Lasso): Penalty term driving non-essential feature coefficients to exact zero."
        ],
        "example": "Predicting student exam performance based on study hours, attendance, and prior marks using Ridge regression to prevent overfitting."
    },
    {
        "title": "Logistic Regression & Classification Metrics",
        "course": "Machine Learning Foundations (ML301)",
        "source": "ML301 Core Curriculum: Supervised Classification & Evaluation",
        "text": (
            "Logistic regression models binary class probabilities using the sigmoid activation function sigma(z) = 1 / (1 + exp(-z)), "
            "mapping linear combinations z = w^T * X + b into the interval [0, 1]. Model parameters are learned via Maximum Likelihood "
            "Estimation (MLE) minimizing Binary Cross-Entropy loss. Classification performance is evaluated using a Confusion Matrix: "
            "Precision = TP / (TP + FP), Recall = TP / (TP + FN), and F1-Score = 2 * (Precision * Recall) / (Precision + Recall). "
            "The ROC-AUC curve plots True Positive Rate vs False Positive Rate across all decision thresholds."
        ),
        "key_definitions": [
            "Sigmoid Function: S-shaped monotonic curve mapping real numbers to probabilities [0, 1].",
            "Cross-Entropy Loss: Convex loss measuring divergence between predicted probabilities and ground-truth binary labels.",
            "F1-Score: Harmonic mean of precision and recall, balancing false positives and false negatives."
        ],
        "example": "Classifying whether an enrolled student will need academic intervention based on quiz scores and weekly homework submissions."
    },
    {
        "title": "Decision Trees, Random Forests & Ensemble Learning",
        "course": "Machine Learning Foundations (ML301)",
        "source": "ML301 Core Curriculum: Non-Parametric Trees & Bagging",
        "text": (
            "Decision trees partition the feature space recursively using greedy criteria such as Gini Impurity or Information Gain "
            "(Entropy). While single trees are prone to high variance and overfitting, Ensemble Learning aggregates multiple base "
            "estimators. Random Forests use Bagging (Bootstrap Aggregating) combined with random feature subspace selection at each split, "
            "drastically reducing model variance without increasing bias. Gradient Boosting (GBDT, XGBoost, LightGBM) sequentially fits "
            "new trees to the residual errors of preceding trees via gradient descent in function space."
        ),
        "key_definitions": [
            "Entropy: Information-theoretic measure of impurity H(S) = -sum(p_i * log2(p_i)).",
            "Gini Impurity: Probability of misclassifying a randomly chosen element if labeled according to class distribution.",
            "Bagging: Training independent estimators on bootstrap samples and averaging their predictions to reduce variance."
        ],
        "example": "A Random Forest classifier predicting student course dropouts across diverse demographic and academic factors."
    },
    {
        "title": "Deep Learning: Multi-Layer Perceptrons & Backpropagation",
        "course": "Deep Learning & Neural Networks (ML401)",
        "source": "ML401 Core Curriculum: Feedforward Networks & Optimization",
        "text": (
            "Deep neural networks compose non-linear affine transformations: h = activation(W * x + b). Activation functions like ReLU "
            "(max(0, x)) alleviate the vanishing gradient problem inherent in sigmoid and tanh. Networks are trained using Backpropagation, "
            "which applies the calculus Chain Rule backwards from the loss function to compute analytical partial derivatives dL/dW. "
            "Adaptive gradient optimizers like Adam combine momentum (exponential moving average of gradients) and RMSprop (scaling "
            "learning rates inversely with root mean square of historical squared gradients)."
        ),
        "key_definitions": [
            "ReLU (Rectified Linear Unit): Non-linear activation f(x) = max(0, x), preventing saturation in positive activations.",
            "Backpropagation: Efficient dynamic programming algorithm computing error gradients with respect to all layer weights.",
            "Adam Optimizer: Adaptive Moment Estimation optimizer computing individualized adaptive learning rates per parameter."
        ],
        "example": "Training a multi-layer neural network on student assessment logs to predict semester-end cumulative GPA."
    },
    {
        "title": "Convolutional Neural Networks (CNNs)",
        "course": "Computer Vision & Deep Learning (CV501/ML401)",
        "source": "ML401/CV501 Core Curriculum: Spatial Feature Learning",
        "text": (
            "Convolutional Neural Networks (CNNs) process spatial grid data like images by exploiting translation invariance and local "
            "spatial connectivity. Convolution layers slide learnable parameter kernels across input feature maps, extracting edge, "
            "texture, and semantic feature representations while sharing weights. Pooling layers (Max Pooling) downsample spatial "
            "dimensions, reducing computational overhead and providing translation tolerance. Modern architectures like ResNet utilize "
            "residual skip connections (y = F(x) + x) to train ultra-deep networks without vanishing gradients."
        ),
        "key_definitions": [
            "Convolution Kernel: Small weight tensor convolved across an image to compute local dot products.",
            "Weight Sharing: Using identical kernel weights across all spatial positions, drastically reducing parameters.",
            "Residual Connection: Identity shortcut allowing gradients to flow unimpeded directly through layers during backpropagation."
        ],
        "example": "Automated handwritten answer sheet scanning and digit recognition using a convolutional neural network."
    },
    {
        "title": "Natural Language Processing: Tokenization, TF-IDF & Word2Vec",
        "course": "Natural Language Processing (NLP401)",
        "source": "NLP401 Core Curriculum: Vector Semantics & Language Models",
        "text": (
            "NLP converts unstructured text into numerical vector spaces. Tokenization segments text into words or subwords (Byte-Pair "
            "Encoding). TF-IDF balances Term Frequency (how often a word appears in a document) against Inverse Document Frequency "
            "(penalizing common stop words across the corpus). Word2Vec (Skip-gram and CBOW) learns dense, continuous word embeddings "
            "by predicting surrounding context words, capturing semantic vector arithmetic (e.g., vector('king') - vector('man') + "
            "vector('woman') ~= vector('queen'))."
        ),
        "key_definitions": [
            "Term Frequency - Inverse Document Frequency (TF-IDF): Weighting statistic reflecting document importance in a collection.",
            "Word Embedding: Dense low-dimensional vector capturing semantic similarity in cosine space.",
            "Cosine Similarity: Metric measuring angle similarity between two vectors: (A . B) / (||A|| * ||B||)."
        ],
        "example": "Searching educational lecture transcripts for relevant course concepts using TF-IDF cosine similarity."
    },
    {
        "title": "Transformers, Self-Attention & Large Language Models",
        "course": "Generative AI & Natural Language Processing (AI501/NLP401)",
        "source": "AI501 Core Curriculum: Attention Architectures & RAG Systems",
        "text": (
            "The Transformer architecture replaces recurrent architectures with Multi-Head Self-Attention, processing entire sequences "
            "in parallel. The Scaled Dot-Product Attention is computed as: Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V, "
            "where Queries (Q), Keys (K), and Values (V) are linear projections of input token vectors. Multi-Head attention allows "
            "the model to attend jointly to information from different representation subspaces. Large Language Models (LLMs) scale "
            "these decoder/encoder blocks to billions of parameters, enabling reasoning, generation, and Retrieval-Augmented Generation (RAG)."
        ),
        "key_definitions": [
            "Self-Attention: Mechanism allowing every token in an input sequence to calculate attention weights with all other tokens.",
            "Positional Encoding: Fixed or learnable vectors added to token embeddings to preserve relative token sequence order.",
            "Retrieval-Augmented Generation (RAG): Framework combining vector retrieval of trusted external documents with LLM synthesis."
        ],
        "example": "The Learnova AI Study Assistant uses grounded RAG to retrieve syllabus notes and answer student questions factually."
    },
    {
        "title": "Data Structures: Stacks, Queues & Linked Lists",
        "course": "Data Structures & Algorithms (CS103/CS201)",
        "source": "CS103 Core Curriculum: Fundamental Linear Abstract Data Types",
        "text": (
            "Linear data structures organize elements sequentially. A Singly Linked List consists of nodes containing data and a pointer "
            "to the next node, offering O(1) insertions at head but O(N) sequential search. Stacks enforce Last-In First-Out (LIFO) "
            "semantics with O(1) push and pop operations, fundamental in call stacks, parenthesis matching, and depth-first search. "
            "Queues enforce First-In First-Out (FIFO) semantics with O(1) enqueue and dequeue operations, essential for task scheduling, "
            "BFS frontiers, and printer spoolers. Double-ended queues (Deques) allow insertions and deletions at both ends in O(1)."
        ),
        "key_definitions": [
            "LIFO (Last-In First-Out): Data access order where the most recently inserted item is removed first.",
            "FIFO (First-In First-Out): Data access order where the earliest inserted item is removed first.",
            "Dynamic Array: Contiguous array that automatically resizes when capacity is exceeded, offering O(1) amortized insertion."
        ],
        "example": "Undo/Redo functionality in code editors is implemented using two stacks."
    },
    {
        "title": "Trees & Balanced Search Trees: BST, AVL & Heaps",
        "course": "Advanced Data Structures (CS201)",
        "source": "CS201 Core Curriculum: Hierarchical Data Structures & Balancing",
        "text": (
            "A Binary Search Tree (BST) maintains the property that for every node, left descendant keys are smaller and right descendant "
            "keys are larger, providing O(log N) average search, but degrading to O(N) if unbalanced. AVL Trees guarantee worst-case "
            "O(log N) time by enforcing that balance factors (height(left) - height(right)) remain within {-1, 0, +1}, performing "
            "Single or Double Rotations upon violation. A Binary Heap is a complete binary tree satisfying the heap property (Min-Heap: "
            "parent <= children), allowing O(1) minimum retrieval and O(log N) insertion and extraction, powering Priority Queues."
        ),
        "key_definitions": [
            "AVL Balance Factor: The difference in height between the left and right subtrees of a tree node.",
            "Tree Rotation: Local operation on a binary tree that changes the structure without interfering with in-order traversal.",
            "Priority Queue: Abstract data type where each element has a priority, served before elements of lower priority."
        ],
        "example": "Dijkstra's shortest path algorithm uses a binary min-heap priority queue to extract the nearest unvisited node in O(log V) time."
    },
    {
        "title": "Graph Algorithms: BFS, DFS, Dijkstra & Bellman-Ford",
        "course": "Design & Analysis of Algorithms (CS209)",
        "source": "CS209 Core Curriculum: Graph Traversals & Shortest Paths",
        "text": (
            "Graphs G = (V, E) represent relationships between entities via vertices V and edges E. Breadth-First Search (BFS) explores "
            "outward in concentric waves using a queue in O(V + E) time, finding unweighted shortest paths. Depth-First Search (DFS) uses "
            "recursion/stack in O(V + E) to compute topological sorting and cycle detection. Dijkstra's Algorithm finds single-source "
            "shortest paths on non-negative weighted graphs in O((V + E) log V) using a priority queue. Bellman-Ford handles negative "
            "edge weights and detects negative cycles in O(V * E) by relaxing all edges V - 1 times."
        ),
        "key_definitions": [
            "Topological Sort: Linear ordering of vertices in a Directed Acyclic Graph (DAG) such that edge u->v implies u precedes v.",
            "Edge Relaxation: Updating the shortest known distance to a destination vertex v if passing through u offers a shorter path.",
            "Negative Weight Cycle: A cycle whose total edge sum is negative, causing shortest path distances to decrease infinitely."
        ],
        "example": "Network routing protocols (like OSPF) compute lowest-latency routing tables using Dijkstra's shortest path algorithm."
    },
    {
        "title": "Algorithm Paradigms: Dynamic Programming & Greedy Algorithms",
        "course": "Design & Analysis of Algorithms (CS209)",
        "source": "CS209 Core Curriculum: Optimization Paradigms & Recurrences",
        "text": (
            "Dynamic Programming (DP) solves optimization problems exhibiting Optimal Substructure and Overlapping Subproblems by storing "
            "subproblem solutions to prevent recomputation. Top-Down DP uses recursion with Memoization; Bottom-Up DP iteratively fills a "
            "tabular state array. Canonical DP problems include 0/1 Knapsack, Longest Common Subsequence (LCS), and Matrix Chain Multiplication. "
            "Greedy Algorithms make locally optimal choices at each step with the hope of finding a global optimum, requiring the Greedy "
            "Choice Property and Optimal Substructure (e.g., Fractional Knapsack, Kruskal's/Prim's Minimum Spanning Tree)."
        ),
        "key_definitions": [
            "Optimal Substructure: Property where an optimal solution to the overall problem incorporates optimal solutions to subproblems.",
            "Memoization: Caching computed function return values in a hash table or array indexed by parameter values.",
            "Minimum Spanning Tree (MST): Subgraph connecting all vertices of a weighted undirected graph with minimum total edge weight."
        ],
        "example": "Diff comparison tools between file revisions utilize the Longest Common Subsequence (LCS) dynamic programming algorithm."
    },
    {
        "title": "Operating Systems: CPU Scheduling & Multithreading",
        "course": "Operating Systems (CS207)",
        "source": "CS207 Core Curriculum: Process Management & CPU Scheduling",
        "text": (
            "CPU scheduling decides which ready process is allocated CPU execution time. First-Come First-Served (FCFS) is non-preemptive "
            "and suffers the Convoy Effect. Shortest Job First (SJF) is provably optimal for minimizing average waiting time but requires "
            "predicting burst durations. Round Robin (RR) allocates fixed time quantums pre-emptively, ensuring responsiveness for "
            "time-sharing. Multi-Level Feedback Queues (MLFQ) dynamically adjust process priority based on observed CPU-bound or I/O-bound "
            "behavior, preventing starvation while optimizing interactive response time."
        ),
        "key_definitions": [
            "Preemption: Temporarily interrupting an executing process without its cooperation to switch to another process.",
            "Context Switch: Saving CPU state (registers, program counter, PCB) of the running process and restoring that of the next.",
            "Convoy Effect: Severe waiting times occurring when long CPU-bound processes block short I/O-bound processes in FCFS."
        ],
        "example": "Interactive operating systems use Round Robin with a 10-20ms time quantum to ensure all active UI apps feel responsive."
    },
    {
        "title": "Process Synchronization, Deadlocks & Banker's Algorithm",
        "course": "Operating Systems (CS207)",
        "source": "CS207 Core Curriculum: Concurrency, Semaphores & Deadlock Avoidance",
        "text": (
            "Concurrent access to shared memory causes Race Conditions unless the Critical Section satisfies Mutual Exclusion, Progress, "
            "and Bounded Waiting. Synchronization primitives include Semaphores (counting and binary) and Mutexes. Deadlock occurs when "
            "processes are permanently blocked waiting for resources held by each other. The four Coffman conditions necessary for deadlock "
            "are: Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait. Dijkstra's Banker's Algorithm avoids deadlocks by "
            "simulating resource requests and only granting allocations that leave the system in a guaranteed Safe State."
        ),
        "key_definitions": [
            "Critical Section: Code segment accessing shared resources that must not be executed concurrently by multiple threads.",
            "Semaphore: Integer synchronization variable accessed exclusively through atomic wait() (P) and signal() (V) operations.",
            "Safe State: A state where there exists an execution sequence allowing all processes to finish without encountering deadlock."
        ],
        "example": "The classic Dining Philosophers problem illustrates circular resource contention and mutual deadlock resolution techniques."
    },
    {
        "title": "Virtual Memory: Paging & Page Replacement Algorithms",
        "course": "Operating Systems (CS207)",
        "source": "CS207 Core Curriculum: Memory Hierarchy & Virtual Addressing",
        "text": (
            "Virtual memory separates logical address spaces from physical RAM using Paging. The Memory Management Unit (MMU) translates "
            "virtual addresses into physical addresses via a Page Table, accelerated by the Translation Lookaside Buffer (TLB) hardware cache. "
            "When a process requests a page not present in physical RAM, a Page Fault trap occurs, reading the page from disk swap. "
            "Page replacement algorithms determine which frame to evict: FIFO (vulnerable to Belady's Anomaly), Least Recently Used (LRU) "
            "(approximated via reference bits), and Belady's Optimal Algorithm (evicting the page not needed for the longest future duration)."
        ),
        "key_definitions": [
            "Page Fault: Hardware interrupt triggered when an application accesses a page that is mapped in virtual memory but not loaded in RAM.",
            "Translation Lookaside Buffer (TLB): High-speed associative hardware cache storing recent virtual-to-physical address mappings.",
            "Belady's Anomaly: Counter-intuitive phenomenon where allocating more physical memory frames results in more page faults under FIFO."
        ],
        "example": "Modern operating systems use LRU clock page replacement to maximize cache hit rates for high-priority user applications."
    },
    {
        "title": "Database Management: Relational Model & SQL",
        "course": "Database Management Systems (CS208)",
        "source": "CS208 Core Curriculum: Relational Algebra & Query Optimization",
        "text": (
            "The Relational Database model represents data as relations (tables) with tuples (rows) and attributes (columns). Relational "
            "Algebra operations include Selection (sigma), Projection (pi), Cartesian Product (X), Join (theta and natural join), and Set "
            "operations. SQL translates declarative queries into relational algebra execution plans. Primary keys enforce entity integrity, "
            "while foreign keys enforce referential integrity. Query optimizers use cost-based estimations to choose between nested-loop "
            "joins, hash joins, and index-scan access paths."
        ),
        "key_definitions": [
            "Primary Key: Minimal set of attributes that uniquely and unambiguously identifies a tuple in a table.",
            "Foreign Key: Attribute in one table that references the primary key of another table, ensuring referential consistency.",
            "Query Execution Plan: Sequence of physical steps generated by the database engine to execute an SQL statement."
        ],
        "example": "Executing an inner join between Student and EnrolledCourses tables using an indexed foreign key lookup."
    },
    {
        "title": "Database Normalization (1NF to BCNF) & B+ Trees",
        "course": "Database Management Systems (CS208)",
        "source": "CS208 Core Curriculum: Schema Design & Indexing Structures",
        "text": (
            "Normalization decomposes relational schemas to eliminate data redundancy and prevent insertion, update, and deletion anomalies. "
            "First Normal Form (1NF) enforces atomic, indivisible values. Second Normal Form (2NF) removes partial dependencies on composite "
            "keys. Third Normal Form (3NF) eliminates transitive dependencies between non-prime attributes. Boyce-Codd Normal Form (BCNF) "
            "requires every determinant to be a superkey. For physical storage and rapid search, B+ Trees organize indexed keys in a balanced "
            "multi-way tree where all record pointers reside exclusively in leaf nodes linked as a doubly linked list for fast range scans."
        ),
        "key_definitions": [
            "Functional Dependency (X -> Y): Integrity constraint stating that attribute values of X uniquely determine values of Y.",
            "Transitive Dependency: An indirect functional dependency where X -> Y and Y -> Z, but Y does not functionally determine X.",
            "B+ Tree: Self-balancing search tree maintaining sorted data with O(log N) point lookups and sequential leaf scans."
        ],
        "example": "Splitting an unnormalized Orders table containing repetitive customer addresses into separate Orders and Customers tables."
    },
    {
        "title": "ACID Properties & Database Concurrency Control",
        "course": "Database Management Systems (CS208)",
        "source": "CS208 Core Curriculum: Transactions & Two-Phase Locking",
        "text": (
            "A database transaction represents an atomic logical unit of work satisfying ACID properties: Atomicity (all-or-nothing completion "
            "via write-ahead logging), Consistency (preserving all database constraints), Isolation (concurrent execution yields the same outcome "
            "as sequential execution), and Durability (committed changes persist across crashes). Concurrency control ensures Serializability. "
            "Two-Phase Locking (2PL) guarantees conflict serializability through a growing phase (acquiring locks) and a shrinking phase "
            "(releasing locks). Strict 2PL holds exclusive locks until commit or abort to prevent cascading rollbacks."
        ),
        "key_definitions": [
            "Atomicity: Principle that all operations inside a transaction commit successfully, or the entire transaction is rolled back.",
            "Conflict Serializability: Property of an execution schedule that can be transformed into a serial schedule via non-conflicting swaps.",
            "Write-Ahead Logging (WAL): Durability technique recording transaction intent and undo/redo logs to non-volatile disk before updating data."
        ],
        "example": "A bank funds transfer where deducting $100 from Account A and adding $100 to Account B must execute atomically under Strict 2PL."
    },
    {
        "title": "Computer Networks: OSI 7-Layer & TCP/IP Protocol Architecture",
        "course": "Computer Networks (CS211)",
        "source": "CS211 Core Curriculum: Layered Architectures & Packet Switching",
        "text": (
            "Computer networks decouple communication duties across layered protocol stacks. The OSI 7-Layer model encompasses Physical "
            "(bit transmission), Data Link (framing, MAC addressing, error detection), Network (packet routing, IP addressing), Transport "
            "(end-to-end delivery, port multiplexing), Session, Presentation, and Application. The practical TCP/IP suite condenses these "
            "into Network Access, Internet (IPv4/IPv6, ICMP), Transport (TCP, UDP), and Application (HTTP, DNS, SSH). Encapsulation appends "
            "layer-specific headers (data -> segment -> packet -> frame -> bits) as payload descends the stack."
        ),
        "key_definitions": [
            "Encapsulation: Process where lower network layers wrap higher-layer data units inside standardized protocol headers and trailers.",
            "Subnet Mask: 32-bit number dividing an IP address into network prefix bits and host identifier bits (CIDR notation).",
            "Packet Switching: Transmission technology routing independent data packets dynamically through intermediate routers."
        ],
        "example": "An HTTP web request encapsulated inside a TCP segment with port 443, an IP packet with destination IP, and an Ethernet frame."
    },
    {
        "title": "Transport Layer Protocols: TCP vs UDP & Congestion Control",
        "course": "Computer Networks (CS211)",
        "source": "CS211 Core Curriculum: Reliable Data Transfer & Flow Control",
        "text": (
            "Transmission Control Protocol (TCP) provides connection-oriented, reliable, in-order byte stream delivery via a 3-Way Handshake "
            "(SYN, SYN-ACK, ACK) and 4-way termination. Flow control uses sliding receive windows to avoid overwhelming the recipient. "
            "TCP Congestion Control prevents network collapse through four algorithms: Slow Start (exponential congestion window growth), "
            "Congestion Avoidance (linear growth), Fast Retransmit (triggering resend after 3 duplicate ACKs), and Fast Recovery. In contrast, "
            "User Datagram Protocol (UDP) is connectionless, lightweight, and unordered, preferred for real-time gaming, DNS, and VoIP."
        ),
        "key_definitions": [
            "3-Way Handshake: Synchronization handshake establishing sequence numbers and buffer parameters before TCP data exchange.",
            "Congestion Window (cwnd): Sender-side state variable bounding the number of unacknowledged bytes allowed in flight.",
            "Sliding Window: Protocol mechanism allowing transmission of multiple packets before receiving acknowledgment, optimizing bandwidth."
        ],
        "example": "Streaming live video calls over UDP to minimize latency, while using TCP for reliable financial banking transactions."
    },
    {
        "title": "Theory of Computation: Finite Automata & Regular Expressions",
        "course": "Theory of Computation & Automata (CS210)",
        "source": "CS210 Core Curriculum: Formal Languages & State Machines",
        "text": (
            "Formal language theory categorizes computational power within the Chomsky Hierarchy. A Deterministic Finite Automaton (DFA) "
            "is defined as a 5-tuple (Q, Sigma, delta, q0, F) recognizing Regular Languages. A Non-deterministic Finite Automaton (NFA) "
            "allows epsilon-transitions and multiple transition branches for an input symbol; any NFA can be converted into an equivalent "
            "DFA via Subset Construction with up to 2^|Q| states. Regular Expressions represent regular languages declaratively. The Pumping "
            "Lemma for regular languages proves that non-regular languages (such as L = {0^n 1^n | n >= 0}) cannot be recognized by finite memory."
        ),
        "key_definitions": [
            "Deterministic Finite Automaton: State machine where each state has exactly one defined transition for every input alphabet symbol.",
            "Pumping Lemma: Mathematical property of regular languages used via proof by contradiction to establish that a language is not regular.",
            "Chomsky Hierarchy: Classification hierarchy: Regular (Type 3) < Context-Free (Type 2) < Context-Sensitive (Type 1) < Turing Recognizable (Type 0)."
        ],
        "example": "Lexical analyzers in compilers use deterministic finite automata to tokenize source code keywords, identifiers, and literals."
    },
    {
        "title": "Context-Free Grammars, Pushdown Automata & Turing Machines",
        "course": "Theory of Computation & Automata (CS210)",
        "source": "CS210 Core Curriculum: Grammars, Parsing & Decidability",
        "text": (
            "Context-Free Grammars (CFGs) generate languages requiring nested matching (like balanced parentheses or programming syntax) "
            "using production rules V -> (V | Sigma)*. Pushdown Automata (PDAs) accept context-free languages by augmenting finite control "
            "with a single LIFO memory stack. Turing Machines (TMs) model universal computation using an infinite read/write tape and a "
            "transition function delta: Q x Gamma -> Q x Gamma x {L, R}. Alan Turing proved the Halting Problem is undecidable: no algorithm "
            "can determine whether an arbitrary program will halt or run forever on an input."
        ),
        "key_definitions": [
            "Pushdown Automaton: Finite automaton equipped with an auxiliary unbounded stack storage.",
            "Turing Machine: Abstract computational model capable of simulating any algorithmic computer logic (Church-Turing Thesis).",
            "Undecidability: A decision problem for which it is mathematically impossible to construct an algorithm that always leads to a correct yes/no answer."
        ],
        "example": "Compilers parse nested mathematical expressions and programming language statements using Context-Free Grammars."
    },
    {
        "title": "Computer Architecture: Instruction Pipelining & Cache Memory",
        "course": "Computer Organization & Architecture (CS203)",
        "source": "CS203 Core Curriculum: CPU Pipeline Design & Memory Hierarchy",
        "text": (
            "Instruction pipelining overlaps CPU execution stages: Instruction Fetch (IF), Instruction Decode (ID), Execute (EX), Memory Access "
            "(MEM), and Write Back (WB), ideally completing one instruction per clock cycle. Pipeline Hazards impede throughput: Structural "
            "Hazards (hardware resource conflicts), Data Hazards (Read-After-Write RAW dependencies resolved via Forwarding or Stalls), and "
            "Control Hazards (branch instructions resolved via Branch Prediction). To bridge the CPU-DRAM speed gap, hierarchical Cache "
            "Memory (L1, L2, L3) caches frequently accessed data based on Temporal and Spatial Locality."
        ),
        "key_definitions": [
            "Data Hazard (RAW): Situation where an instruction attempts to read a register before a prior instruction has written its result.",
            "Forwarding (Bypassing): Hardware routing data directly from internal pipeline registers to dependent execution units without waiting for Write-Back.",
            "Spatial Locality: Principle that memory locations adjacent to recently accessed addresses are highly likely to be accessed soon."
        ],
        "example": "Branch prediction units in modern processors maintain history branch target buffers to keep the execution pipeline filled."
    },
    {
        "title": "Cloud Computing, Microservices & Docker Containers",
        "course": "Cloud Computing & Distributed Systems (CS304)",
        "source": "CS304 Core Curriculum: Virtualization & Cloud Native Architecture",
        "text": (
            "Cloud computing delivers on-demand compute infrastructure under three primary service models: Infrastructure as a Service (IaaS), "
            "Platform as a Service (PaaS), and Software as a Service (SaaS). Microservices architecture decomposes monolithic applications "
            "into autonomous, loosely coupled services communicating via lightweight REST APIs or gRPC. Docker containers package applications "
            "with their dependencies using OS-level virtualization (Linux cgroups and namespaces), providing fast, isolated execution. "
            "Kubernetes orchestrates container deployment, horizontal scaling, self-healing, and load balancing across multi-node clusters."
        ),
        "key_definitions": [
            "Containerization: Lightweight virtualization packaging an app with dependencies, sharing the host OS kernel.",
            "Microservices: Architectural style structuring an application as a collection of small, independently deployable services.",
            "CAP Theorem: Distributed computing principle stating a system can satisfy at most two of: Consistency, Availability, and Partition Tolerance."
        ],
        "example": "Deploying the Learnova AI React frontend, Spring Boot backend, and Python ML service as independent Docker containers managed by Kubernetes."
    },
    {
        "title": "Cryptography: Symmetric, Asymmetric (RSA) & Hashing",
        "course": "Information Security & Cryptography (CS303)",
        "source": "CS303 Core Curriculum: Encryption Schemes & Message Authentication",
        "text": (
            "Cryptography guarantees Confidentiality, Integrity, Authentication, and Non-repudiation. Symmetric encryption (AES-256) uses "
            "the same secret key for encryption and decryption, offering rapid throughput for bulk data. Asymmetric encryption (RSA, ECC) "
            "uses a mathematically linked key pair: a public key for encryption and a private key for decryption. RSA security relies on the "
            "computational difficulty of factoring the product of two large prime numbers. Cryptographic Hash Functions (SHA-256) are deterministic, "
            "pre-image resistant one-way functions generating fixed-length digests, fundamental in digital signatures and password hashing (BCrypt)."
        ),
        "key_definitions": [
            "Public-Key Cryptography: Asymmetric scheme where encryption keys can be openly shared while decryption keys remain secret.",
            "Cryptographic Hash: Mathematical algorithm mapping arbitrary-size data to a fixed bit string with avalanche effect and collision resistance.",
            "BCrypt: Adaptive password hashing function incorporating cryptographic salts and configurable work factor to prevent rainbow table attacks."
        ],
        "example": "HTTPS uses RSA/ECC during TLS handshake to securely negotiate a shared AES symmetric session key for encrypting web traffic."
    }
]

# Initialize TF-IDF Vectorizer across the entire knowledge base
corpus = [item["title"] + " " + item["course"] + " " + item["text"] + " " + " ".join(item.get("key_definitions", [])) for item in ACADEMIC_KNOWLEDGE_BASE]
vectorizer = TfidfVectorizer(stop_words="english", ngram_range=(1, 2))
tfidf_matrix = vectorizer.fit_transform(corpus)

def search(query: str, limit: int = 3):
    """Semantic keyword retrieval over the syllabus knowledge base."""
    if not query or not query.strip():
        return []
    
    query_vec = vectorizer.transform([query])
    scores = cosine_similarity(query_vec, tfidf_matrix)[0]
    ranked_indices = scores.argsort()[::-1][:limit]
    
    hits = []
    for idx in ranked_indices:
        if scores[idx] > 0.04:
            hits.append({
                **ACADEMIC_KNOWLEDGE_BASE[idx],
                "similarity_score": round(float(scores[idx]), 3)
            })
    return hits

def notes(topic: str, limit: int = 4):
    """Retrieve grounded structured study notes for a syllabus topic."""
    hits = search(topic, limit)
    
    if not hits:
        # Structured fallback notes for custom or emerging topics
        return {
            "title": topic,
            "sections": [
                {
                    "heading": "Conceptual Overview",
                    "content": f"{topic} represents an essential syllabus concept. Focus on understanding the foundational theoretical principles, formal definitions, and standard algorithmic formulations."
                },
                {
                    "heading": "Step-by-Step Methodology",
                    "content": "1. Formulate problem inputs, constraints, and boundary conditions.\n2. Apply the canonical algorithm or mathematical theorem.\n3. Trace step-by-step execution on a concrete numerical or code example.\n4. Analyze worst-case and average-case time and space complexities."
                },
                {
                    "heading": "Recommended Practice Check",
                    "content": "Explain this concept in your own words without referencing materials, solve one diagnostic problem, and complete an adaptive quiz on this topic to test active recall."
                }
            ],
            "sources": ["Learnova AI Curated Educational Curriculum Knowledge Base"]
        }

    primary = hits[0]
    sections = [
        {
            "heading": "Topic Introduction & Theoretical Principles",
            "content": primary["text"]
        },
        {
            "heading": "Key Definitions & Mathematical Terminology",
            "content": "\n".join(f"• {d}" for d in primary.get("key_definitions", [])) if primary.get("key_definitions") else "Review core vocabulary and formal notation thoroughly."
        },
        {
            "heading": "Concrete Academic Example & Application",
            "content": primary.get("example", "Work through a small numerical or algorithmic example to solidify conceptual retention.")
        },
        {
            "heading": "Self-Assessment Practice Verification",
            "content": "1. State the central theorem or governing algorithmic invariant.\n2. Analyze edge cases and worst-case computational complexity.\n3. Take an adaptive practice quiz on this topic to reinforce active recall."
        }
    ]

    sources = list(dict.fromkeys(h["source"] for h in hits))
    return {
        "title": primary["title"],
        "course": primary.get("course", "Academic Curriculum"),
        "sections": sections,
        "sources": sources
    }
