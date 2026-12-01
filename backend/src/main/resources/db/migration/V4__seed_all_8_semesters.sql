-- Seed complete 8-semester engineering curriculum into courses table
INSERT IGNORE INTO courses(code, name, semester, credits, description) VALUES
-- Semester 1
('MA101', 'Engineering Mathematics I', 1, 4, 'Calculus, Linear Algebra, Matrix Decompositions, and Infinite Series'),
('PH101', 'Engineering Physics', 1, 4, 'Semiconductor Physics, Wave Optics, Lasers, and Quantum Mechanics Foundations'),
('EE101', 'Basic Electrical Engineering', 1, 3, 'DC Circuits, AC Analysis, Transformers, and Electrical Machinery'),
('CS101', 'Programming for Problem Solving in C', 1, 4, 'Algorithms, Flowcharts, Pointers, Arrays, Dynamic Memory, and File Handling'),
('ME101', 'Engineering Graphics & Design', 1, 3, 'Orthographic Projections, Isometric Views, and Computer-Aided Drafting'),
('EN101', 'Technical Communication & Professional English', 1, 2, 'Grammar, Technical Report Writing, and Oral Presentations'),
('CS102', 'Python Programming Workshop', 1, 2, 'Python Data Structures, Modules, File Automation, and Scripting'),

-- Semester 2
('MA102', 'Engineering Mathematics II', 2, 4, 'Differential Equations, Vector Calculus, and Laplace Transforms'),
('CH101', 'Engineering Chemistry', 2, 3, 'Electrochemistry, Polymers, Water Treatment, and Instrumental Analysis'),
('EC101', 'Basic Electronics Engineering', 2, 3, 'Semiconductor Diodes, BJT, MOSFET, Op-Amps, and Digital Logic Gates'),
('CS103', 'Data Structures & Algorithms Fundamentals', 2, 4, 'Abstract Data Types, Linked Lists, Stacks, Queues, and Sorting Algorithms'),
('CS104', 'Object-Oriented Programming with Java', 2, 3, 'Encapsulation, Inheritance, Polymorphism, Interfaces, and Collections'),
('ME102', 'Manufacturing Practices & Workshop', 2, 2, 'Fitting, Machine Shop, Welding, Sheet Metal, and 3D Printing'),
('ES101', 'Environmental Science & Sustainability', 2, 2, 'Ecosystems, Renewable Energy, Pollution Control, and Climate Change'),

-- Semester 3
('CS201', 'Advanced Data Structures', 3, 4, 'Binary Search Trees, AVL Trees, Red-Black Trees, Heaps, and Graph Traversals'),
('CS202', 'Discrete Mathematics', 3, 4, 'Propositional Logic, Set Theory, Relations, Combinatorics, and Graph Theory'),
('CS203', 'Computer Organization & Architecture', 3, 4, 'Instruction Set Architecture, Pipeline Hazards, Cache Memory, and Virtual Memory'),
('CS204', 'Digital Logic Design', 3, 3, 'Combinational Circuits, Sequential Circuits, Flip-Flops, Registers, and Finite State Machines'),
('CS205', 'Object-Oriented Software Engineering', 3, 3, 'UML Modeling, Software Design Patterns, Requirements Engineering, and Agile'),
('MA201', 'Probability, Statistics & Stochastic Processes', 3, 3, 'Random Variables, Probability Distributions, Bayes Theorem, and Hypothesis Testing'),
('CS206', 'Linux System Programming & Shell Scripting', 3, 2, 'Bash Scripting, Unix Process Management, System Calls, and Signals'),

-- Semester 4
('CS207', 'Operating Systems', 4, 4, 'CPU Scheduling, Process Synchronization, Deadlocks, Paging, and File Systems'),
('CS208', 'Database Management Systems', 4, 4, 'Relational Model, SQL, Normalization (1NF to BCNF), Indexing, and ACID Transactions'),
('CS209', 'Design and Analysis of Algorithms', 4, 4, 'Divide and Conquer, Greedy Algorithms, Dynamic Programming, and NP-Completeness'),
('CS210', 'Theory of Computation & Automata', 4, 4, 'Regular Expressions, Finite Automata, Context-Free Grammars, and Turing Machines'),
('CS211', 'Computer Networks', 4, 3, 'OSI Model, TCP/IP, Subnetting, Routing Protocols, and Network Security'),
('CS212', 'Web Technologies & Full-Stack Development', 4, 3, 'HTML5, CSS3, Modern JavaScript, RESTful APIs, and Client-Server Architecture'),
('AI201', 'Principles of Artificial Intelligence', 4, 3, 'State Space Search, Heuristic Search, Game Trees, and Propositional Reasoning'),

-- Semester 5
('AI301', 'Artificial Intelligence & Intelligent Agents', 5, 4, 'Informed Search, A* Algorithm, Constraint Satisfaction, and Adversarial Search'),
('ML301', 'Machine Learning Foundations', 5, 4, 'Supervised Learning, Linear and Logistic Regression, Decision Trees, and Model Evaluation'),
('CS301', 'Compiler Design', 5, 4, 'Lexical Analysis, LL/LR Parsers, Syntax-Directed Translation, and Code Optimization'),
('CS302', 'Software Engineering & DevOps', 5, 3, 'Continuous Integration, Docker Containerization, Kubernetes, and Automated Testing'),
('CS303', 'Information Security & Cryptography', 5, 3, 'Symmetric Encryption, RSA, Hashing Algorithms, Digital Signatures, and Network Attacks'),
('CS304', 'Cloud Computing & Distributed Systems', 5, 3, 'Cloud Service Models (IaaS, PaaS, SaaS), AWS Architecture, and Microservices'),
('DA301', 'Data Analytics & Visualization', 5, 3, 'Exploratory Data Analysis, Pandas, NumPy, Matplotlib, Seaborn, and Dashboards'),

-- Semester 6
('ML401', 'Deep Learning & Neural Networks', 6, 4, 'Multi-Layer Perceptrons, Backpropagation, CNNs for Vision, and Optimization Algorithms'),
('NLP401', 'Natural Language Processing', 6, 4, 'Text Preprocessing, Tokenization, TF-IDF, Word2Vec, and Sequence Models'),
('CS401', 'Big Data Analytics & Spark', 6, 3, 'Hadoop Distributed File System, MapReduce, Apache Spark, and NoSQL Databases'),
('CS402', 'Internet of Things (IoT) Systems', 6, 3, 'Embedded Microcontrollers, Sensors, Actuators, MQTT Protocol, and Edge Devices'),
('CS403', 'Mobile Application Development', 6, 3, 'React Native, State Management, SQLite Storage, and Mobile UI/UX Design'),
('CS404', 'Cyber Forensics & Ethical Hacking', 6, 3, 'Vulnerability Assessment, Penetration Testing, Log Analysis, and Incident Response'),
('ML402', 'Machine Learning Operations (MLOps)', 6, 2, 'Model Versioning, Deployment Pipelines, Monitoring, and Model Drift Detection'),

-- Semester 7
('AI501', 'Generative AI & Large Language Models', 7, 4, 'Transformer Architectures, Attention Mechanisms, RAG Systems, and LLM Prompting'),
('CV501', 'Computer Vision & Image Processing', 7, 4, 'Spatial Filtering, Edge Detection, Object Recognition, YOLO, and Image Segmentation'),
('CS501', 'Distributed Systems & Blockchain', 7, 3, 'Consensus Algorithms, Byzantine Fault Tolerance, Smart Contracts, and Ethereum'),
('CS502', 'High Performance Computing', 7, 3, 'Parallel Programming, OpenMP, MPI, and CUDA GPU Acceleration'),
('AI502', 'Reinforcement Learning & Robotics', 7, 3, 'Markov Decision Processes, Q-Learning, Deep Q-Networks, and Policy Gradients'),
('CS503', 'Explainable & Responsible AI', 7, 3, 'Model Interpretability, SHAP, LIME, Algorithmic Fairness, and AI Ethics'),
('PR501', 'Capstone Research Project - Phase I', 7, 3, 'Problem Formulation, Literature Review, Methodology Design, and System Architecture'),

-- Semester 8
('AI601', 'Multimodal AI & Speech Systems', 8, 4, 'Vision-Language Models, Audio Feature Extraction, Automatic Speech Recognition, and Multimodal Fusion'),
('CS601', 'Quantum Computing Fundamentals', 8, 3, 'Qubits, Quantum Superposition, Entanglement, Grovers Algorithm, and Shors Algorithm'),
('CS602', 'Enterprise System Design & Scalability', 8, 3, 'Horizontal Scaling, Caching Strategies, Database Sharding, and Event-Driven Architecture'),
('CS603', 'Edge AI & Model Optimization', 8, 3, 'Weight Pruning, Model Quantization, Knowledge Distillation, and TensorRT Inference'),
('MG601', 'Engineering Entrepreneurship & IP', 8, 3, 'Product Management, Intellectual Property Rights, Patents, and Tech Commercialization'),
('PR601', 'Capstone Research Project - Phase II & Viva', 8, 6, 'End-to-End System Implementation, Empirical Evaluation, Research Paper, and Defense');

-- Seed syllabus units for all new courses
INSERT IGNORE INTO syllabus_units(course_id, unit_number, title)
SELECT id, 1, 'Core Foundations & Principles' FROM courses WHERE id NOT IN (SELECT course_id FROM syllabus_units);

-- Seed core topics
INSERT IGNORE INTO topics(course_id, unit_id, title, difficulty, content)
SELECT c.id, u.id, 'Pointers & Dynamic Memory in C', 'MEDIUM', 'Dynamic memory allocation with malloc and free.'
FROM courses c JOIN syllabus_units u ON u.course_id = c.id WHERE c.code = 'CS101';

INSERT IGNORE INTO topics(course_id, unit_id, title, difficulty, content)
SELECT c.id, u.id, 'OOP Polymorphism & Inheritance', 'MEDIUM', 'Method overriding, abstract classes, and interface contracts.'
FROM courses c JOIN syllabus_units u ON u.course_id = c.id WHERE c.code = 'CS104';

INSERT IGNORE INTO topics(course_id, unit_id, title, difficulty, content)
SELECT c.id, u.id, 'CPU Scheduling & Synchronization', 'HARD', 'Process states, semaphores, mutexes, and deadlock avoidance.'
FROM courses c JOIN syllabus_units u ON u.course_id = c.id WHERE c.code = 'CS207';

INSERT IGNORE INTO topics(course_id, unit_id, title, difficulty, content)
SELECT c.id, u.id, 'Relational Normalization & SQL', 'MEDIUM', 'Functional dependencies, 3NF, BCNF, and ACID transaction isolation.'
FROM courses c JOIN syllabus_units u ON u.course_id = c.id WHERE c.code = 'CS208';

INSERT IGNORE INTO topics(course_id, unit_id, title, difficulty, content)
SELECT c.id, u.id, 'Supervised Machine Learning', 'MEDIUM', 'Parametric models, regularization, bias-variance tradeoff, and validation.'
FROM courses c JOIN syllabus_units u ON u.course_id = c.id WHERE c.code = 'ML301';

INSERT IGNORE INTO topics(course_id, unit_id, title, difficulty, content)
SELECT c.id, u.id, 'Convolutional Neural Networks', 'HARD', 'Convolution kernels, pooling layers, feature maps, and image classification.'
FROM courses c JOIN syllabus_units u ON u.course_id = c.id WHERE c.code = 'ML401';

INSERT IGNORE INTO topics(course_id, unit_id, title, difficulty, content)
SELECT c.id, u.id, 'Transformers & Attention Mechanisms', 'HARD', 'Self-attention, multi-head projections, and generative language modeling.'
FROM courses c JOIN syllabus_units u ON u.course_id = c.id WHERE c.code = 'AI501';

INSERT IGNORE INTO topics(course_id, unit_id, title, difficulty, content)
SELECT c.id, u.id, 'Multimodal Vision-Language Models', 'HARD', 'Cross-attention, visual feature projection, and prompt grounding.'
FROM courses c JOIN syllabus_units u ON u.course_id = c.id WHERE c.code = 'AI601';
