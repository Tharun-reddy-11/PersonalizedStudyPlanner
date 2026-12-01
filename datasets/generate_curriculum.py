import csv
from pathlib import Path

curriculum = [
    # Semester 1
    (1, "MA101", "Engineering Mathematics I", 4, "Calculus, Linear Algebra, Matrix Decompositions, and Infinite Series"),
    (1, "PH101", "Engineering Physics", 4, "Semiconductor Physics, Wave Optics, Lasers, and Quantum Mechanics Foundations"),
    (1, "EE101", "Basic Electrical Engineering", 3, "DC Circuits, AC Analysis, Transformers, and Electrical Machinery"),
    (1, "CS101", "Programming for Problem Solving in C", 4, "Algorithms, Flowcharts, Pointers, Arrays, Dynamic Memory, and File Handling"),
    (1, "ME101", "Engineering Graphics & Design", 3, "Orthographic Projections, Isometric Views, and Computer-Aided Drafting"),
    (1, "EN101", "Technical Communication & Professional English", 2, "Grammar, Technical Report Writing, and Oral Presentations"),
    (1, "CS102", "Python Programming Workshop", 2, "Python Data Structures, Modules, File Automation, and Scripting"),

    # Semester 2
    (2, "MA102", "Engineering Mathematics II", 4, "Differential Equations, Vector Calculus, and Laplace Transforms"),
    (2, "CH101", "Engineering Chemistry", 3, "Electrochemistry, Polymers, Water Treatment, and Instrumental Analysis"),
    (2, "EC101", "Basic Electronics Engineering", 3, "Semiconductor Diodes, BJT, MOSFET, Op-Amps, and Digital Logic Gates"),
    (2, "CS103", "Data Structures & Algorithms Fundamentals", 4, "Abstract Data Types, Linked Lists, Stacks, Queues, and Sorting Algorithms"),
    (2, "CS104", "Object-Oriented Programming with Java", 3, "Encapsulation, Inheritance, Polymorphism, Interfaces, and Collections"),
    (2, "ME102", "Manufacturing Practices & Workshop", 2, "Fitting, Machine Shop, Welding, Sheet Metal, and 3D Printing"),
    (2, "ES101", "Environmental Science & Sustainability", 2, "Ecosystems, Renewable Energy, Pollution Control, and Climate Change"),

    # Semester 3
    (3, "CS201", "Advanced Data Structures", 4, "Binary Search Trees, AVL Trees, Red-Black Trees, Heaps, and Graph Traversals"),
    (3, "CS202", "Discrete Mathematics", 4, "Propositional Logic, Set Theory, Relations, Combinatorics, and Graph Theory"),
    (3, "CS203", "Computer Organization & Architecture", 4, "Instruction Set Architecture, Pipeline Hazards, Cache Memory, and Virtual Memory"),
    (3, "CS204", "Digital Logic Design", 3, "Combinational Circuits, Sequential Circuits, Flip-Flops, Registers, and Finite State Machines"),
    (3, "CS205", "Object-Oriented Software Engineering", 3, "UML Modeling, Software Design Patterns, Requirements Engineering, and Agile"),
    (3, "MA201", "Probability, Statistics & Stochastic Processes", 3, "Random Variables, Probability Distributions, Bayes Theorem, and Hypothesis Testing"),
    (3, "CS206", "Linux System Programming & Shell Scripting", 2, "Bash Scripting, Unix Process Management, System Calls, and Signals"),

    # Semester 4
    (4, "CS207", "Operating Systems", 4, "CPU Scheduling, Process Synchronization, Deadlocks, Paging, and File Systems"),
    (4, "CS208", "Database Management Systems", 4, "Relational Model, SQL, Normalization (1NF to BCNF), Indexing, and ACID Transactions"),
    (4, "CS209", "Design and Analysis of Algorithms", 4, "Divide and Conquer, Greedy Algorithms, Dynamic Programming, and NP-Completeness"),
    (4, "CS210", "Theory of Computation & Automata", 4, "Regular Expressions, Finite Automata, Context-Free Grammars, and Turing Machines"),
    (4, "CS211", "Computer Networks", 3, "OSI Model, TCP/IP, Subnetting, Routing Protocols, and Network Security"),
    (4, "CS212", "Web Technologies & Full-Stack Development", 3, "HTML5, CSS3, Modern JavaScript, RESTful APIs, and Client-Server Architecture"),
    (4, "AI201", "Principles of Artificial Intelligence", 3, "State Space Search, Heuristic Search, Game Trees, and Propositional Reasoning"),

    # Semester 5
    (5, "AI301", "Artificial Intelligence & Intelligent Agents", 4, "Informed Search, A* Algorithm, Constraint Satisfaction, and Adversarial Search"),
    (5, "ML301", "Machine Learning Foundations", 4, "Supervised Learning, Linear/Logistic Regression, Decision Trees, and Model Evaluation"),
    (5, "CS301", "Compiler Design", 4, "Lexical Analysis, LL/LR Parsers, Syntax-Directed Translation, and Code Optimization"),
    (5, "CS302", "Software Engineering & DevOps", 3, "Continuous Integration, Docker Containerization, Kubernetes, and Automated Testing"),
    (5, "CS303", "Information Security & Cryptography", 3, "Symmetric Encryption, RSA, Hashing Algorithms, Digital Signatures, and Network Attacks"),
    (5, "CS304", "Cloud Computing & Distributed Systems", 3, "Cloud Service Models (IaaS, PaaS, SaaS), AWS Architecture, and Microservices"),
    (5, "DA301", "Data Analytics & Visualization", 3, "Exploratory Data Analysis, Pandas, NumPy, Matplotlib, Seaborn, and Dashboards"),

    # Semester 6
    (6, "ML401", "Deep Learning & Neural Networks", 4, "Multi-Layer Perceptrons, Backpropagation, CNNs for Vision, and Optimization Algorithms"),
    (6, "NLP401", "Natural Language Processing", 4, "Text Preprocessing, Tokenization, TF-IDF, Word2Vec, and Sequence Models"),
    (6, "CS401", "Big Data Analytics & Spark", 3, "Hadoop Distributed File System, MapReduce, Apache Spark, and NoSQL Databases"),
    (6, "CS402", "Internet of Things (IoT) Systems", 3, "Embedded Microcontrollers, Sensors, Actuators, MQTT Protocol, and Edge Devices"),
    (6, "CS403", "Mobile Application Development", 3, "React Native, State Management, SQLite Storage, and Mobile UI/UX Design"),
    (6, "CS404", "Cyber Forensics & Ethical Hacking", 3, "Vulnerability Assessment, Penetration Testing, Log Analysis, and Incident Response"),
    (6, "ML402", "Machine Learning Operations (MLOps)", 2, "Model Versioning, Deployment Pipelines, Monitoring, and Model Drift Detection"),

    # Semester 7
    (7, "AI501", "Generative AI & Large Language Models", 4, "Transformer Architectures, Attention Mechanisms, RAG Systems, and LLM Prompting"),
    (7, "CV501", "Computer Vision & Image Processing", 4, "Spatial Filtering, Edge Detection, Object Recognition, YOLO, and Image Segmentation"),
    (7, "CS501", "Distributed Systems & Blockchain", 3, "Consensus Algorithms, Byzantine Fault Tolerance, Smart Contracts, and Ethereum"),
    (7, "CS502", "High Performance Computing", 3, "Parallel Programming, OpenMP, MPI, and CUDA GPU Acceleration"),
    (7, "AI502", "Reinforcement Learning & Robotics", 3, "Markov Decision Processes, Q-Learning, Deep Q-Networks, and Policy Gradients"),
    (7, "CS503", "Explainable & Responsible AI", 3, "Model Interpretability, SHAP, LIME, Algorithmic Fairness, and AI Ethics"),
    (7, "PR501", "Capstone Research Project - Phase I", 3, "Problem Formulation, Literature Review, Methodology Design, and System Architecture"),

    # Semester 8
    (8, "AI601", "Multimodal AI & Speech Systems", 4, "Vision-Language Models, Audio Feature Extraction, Automatic Speech Recognition, and Multimodal Fusion"),
    (8, "CS601", "Quantum Computing Fundamentals", 3, "Qubits, Quantum Superposition, Entanglement, Grover's Algorithm, and Shor's Algorithm"),
    (8, "CS602", "Enterprise System Design & Scalability", 3, "Horizontal Scaling, Caching Strategies, Database Sharding, and Event-Driven Architecture"),
    (8, "CS603", "Edge AI & Model Optimization", 3, "Weight Pruning, Model Quantization, Knowledge Distillation, and TensorRT Inference"),
    (8, "MG601", "Engineering Entrepreneurship & IP", 3, "Product Management, Intellectual Property Rights, Patents, and Tech Commercialization"),
    (8, "PR601", "Capstone Research Project - Phase II & Viva", 6, "End-to-End System Implementation, Empirical Evaluation, Research Paper, and Defense")
]

dest = Path(r"D:\Projects\PersonalizedStudyPlanner\datasets\engineering_curriculum_8_semesters.csv")
dest.parent.mkdir(parents=True, exist_ok=True)

with open(dest, "w", newline="", encoding="utf-8") as f:
    writer = csv.writer(f)
    writer.writerow(["semester", "course_code", "course_name", "credits", "description"])
    for row in curriculum:
        writer.writerow(row)

print(f"Successfully wrote {len(curriculum)} courses across 8 semesters to {dest}")
