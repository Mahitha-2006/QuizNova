// ================= DATABASE SEED DATA =================
const SEED_CATEGORIES = [
    // Programming
    { id: 1, name: 'HTML', slug: 'html', area: 'Programming' },
    { id: 2, name: 'CSS', slug: 'css', area: 'Programming' },
    { id: 3, name: 'JavaScript', slug: 'javascript', area: 'Programming' },
    { id: 4, name: 'Python', slug: 'python', area: 'Programming' },
    { id: 5, name: 'Java', slug: 'java', area: 'Programming' },
    { id: 6, name: 'C++', slug: 'cpp', area: 'Programming' },
    // Computer Science
    { id: 7, name: 'Data Structures', slug: 'data-structures', area: 'Computer Science' },
    { id: 8, name: 'Algorithms', slug: 'algorithms', area: 'Computer Science' },
    { id: 9, name: 'Operating Systems', slug: 'operating-systems', area: 'Computer Science' },
    { id: 10, name: 'DBMS', slug: 'dbms', area: 'Computer Science' },
    { id: 11, name: 'Computer Networks', slug: 'computer-networks', area: 'Computer Science' },
    // Aptitude
    { id: 12, name: 'Quantitative Aptitude', slug: 'quantitative-aptitude', area: 'Aptitude' },
    { id: 13, name: 'Logical Reasoning', slug: 'logical-reasoning', area: 'Aptitude' },
    { id: 14, name: 'Verbal Ability', slug: 'verbal-ability', area: 'Aptitude' },
    // AI & Machine Learning
    { id: 15, name: 'Machine Learning', slug: 'machine-learning', area: 'AI & Machine Learning' },
    { id: 16, name: 'Deep Learning', slug: 'deep-learning', area: 'AI & Machine Learning' },
    { id: 17, name: 'NLP', slug: 'nlp', area: 'AI & Machine Learning' },
    { id: 18, name: 'Generative AI', slug: 'generative-ai', area: 'AI & Machine Learning' }
];

const SEED_QUESTIONS = [
    // === HTML (html) ===
    {
        id: 1,
        category_id: 1,
        question_text: 'What does HTML stand for?',
        option_a: 'Hyper Text Markup Language',
        option_b: 'Home Tool Markup Language',
        option_c: 'Hyperlink and Text Markup Language',
        option_d: 'High Tech Markup Language',
        correct_option: 0,
        difficulty: 'Easy',
        explanation: 'HTML stands for Hyper Text Markup Language. It is the standard markup language for creating web pages.'
    },
    {
        id: 2,
        category_id: 1,
        question_text: 'Which HTML element is used for the largest heading?',
        option_a: '<heading>',
        option_b: '<h6>',
        option_c: '<h1>',
        option_d: '<head>',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'The <h1> element defines the most important and largest heading in HTML.'
    },
    {
        id: 3,
        category_id: 1,
        question_text: 'What is the correct HTML element for inserting a line break?',
        option_a: '<break>',
        option_b: '<br>',
        option_c: '<lb>',
        option_d: '<hr>',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'The <br> tag inserts a single line break. It is an empty tag, meaning it has no end tag.'
    },
    {
        id: 4,
        category_id: 1,
        question_text: 'Which character is used to indicate an end tag in HTML?',
        option_a: '<',
        option_b: '*',
        option_c: '^',
        option_d: '/',
        correct_option: 3,
        difficulty: 'Easy',
        explanation: 'The forward slash (/) character is used in closing tags, e.g., </p>.'
    },
    {
        id: 5,
        category_id: 1,
        question_text: 'How can you open a link in a new tab/browser window in HTML?',
        option_a: '<a href="url" target="new">',
        option_b: '<a href="url" new>',
        option_c: '<a href="url" target="_blank">',
        option_d: '<a href="url" target="_self">',
        correct_option: 2,
        difficulty: 'Medium',
        explanation: 'Setting target="_blank" in an anchor tag instructs the browser to open the linked document in a new window or tab.'
    },
    {
        id: 6,
        category_id: 1,
        question_text: 'In HTML5, which tag is used to specify a footer for a document or section?',
        option_a: '<bottom>',
        option_b: '<foot>',
        option_c: '<section-footer>',
        option_d: '<footer>',
        correct_option: 3,
        difficulty: 'Medium',
        explanation: 'The <footer> tag defines a footer for a document or section, containing authorship, copyright, contact info, etc.'
    },

    // === CSS (css) ===
    {
        id: 7,
        category_id: 2,
        question_text: 'What does CSS stand for?',
        option_a: 'Creative Style Sheets',
        option_b: 'Cascading Style Sheets',
        option_c: 'Computer Style Sheets',
        option_d: 'Colorful Style Sheets',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'CSS stands for Cascading Style Sheets. It describes how HTML elements are to be displayed on screen, paper, or in other media.'
    },
    {
        id: 8,
        category_id: 2,
        question_text: 'Where in an HTML document is the correct place to refer to an external style sheet?',
        option_a: 'In the <body> section',
        option_b: 'At the end of the document',
        option_c: 'In the <head> section',
        option_d: 'In the <meta> tags',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'External style sheets should be linked inside the <head> section using the <link> tag.'
    },
    {
        id: 9,
        category_id: 2,
        question_text: 'Which CSS property is used to change the background color?',
        option_a: 'color',
        option_b: 'bgcolor',
        option_c: 'background-color',
        option_d: 'background-image',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'The background-color property specifies the background color of an element.'
    },
    {
        id: 10,
        category_id: 2,
        question_text: 'Which CSS property controls the text size?',
        option_a: 'font-style',
        option_b: 'text-size',
        option_c: 'font-size',
        option_d: 'text-style',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'The font-size property sets the size of the font.'
    },
    {
        id: 11,
        category_id: 2,
        question_text: 'How do you display a border like this: top=10px, bottom=5px, left=20px, right=1px in a shorthand border-width property?',
        option_a: 'border-width: 10px 1px 5px 20px;',
        option_b: 'border-width: 10px 20px 5px 1px;',
        option_c: 'border-width: 10px 5px 20px 1px;',
        option_d: 'border-width: 5px 20px 10px 1px;',
        correct_option: 0,
        difficulty: 'Hard',
        explanation: 'The border-width shorthand order is top, right, bottom, left (clockwise: TRBL). So top=10px, right=1px, bottom=5px, left=20px is 10px 1px 5px 20px.'
    },
    {
        id: 12,
        category_id: 2,
        question_text: 'What is the default value of the position property in CSS?',
        option_a: 'relative',
        option_b: 'fixed',
        option_c: 'absolute',
        option_d: 'static',
        correct_option: 3,
        difficulty: 'Medium',
        explanation: 'HTML elements are positioned static by default. Static positioned elements are not affected by the top, bottom, left, and right properties.'
    },

    // === JavaScript (javascript) ===
    {
        id: 13,
        category_id: 3,
        question_text: 'Inside which HTML element do we put JavaScript code?',
        option_a: '<js>',
        option_b: '<scripting>',
        option_c: '<script>',
        option_d: '<javascript>',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'In HTML, JavaScript code is inserted between <script> and </script> tags.'
    },
    {
        id: 14,
        category_id: 3,
        question_text: 'What is the correct syntax for referring to an external script called "xxx.js"?',
        option_a: '<script name="xxx.js">',
        option_b: '<script src="xxx.js">',
        option_c: '<script href="xxx.js">',
        option_d: '<script link="xxx.js">',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'Use the src attribute of the <script> tag to reference external JavaScript files.'
    },
    {
        id: 15,
        category_id: 3,
        question_text: 'How do you write "Hello World" in an alert box in JS?',
        option_a: 'msgBox("Hello World");',
        option_b: 'alert("Hello World");',
        option_c: 'msg("Hello World");',
        option_d: 'alertBox("Hello World");',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'The alert() method displays an alert box with a specified message and an OK button.'
    },
    {
        id: 16,
        category_id: 3,
        question_text: 'How do you create a function in JavaScript?',
        option_a: 'function myFunction()',
        option_b: 'function:myFunction()',
        option_c: 'function = myFunction()',
        option_d: 'def myFunction():',
        correct_option: 0,
        difficulty: 'Easy',
        explanation: 'A function in JavaScript is defined with the function keyword, followed by a name, and parentheses.'
    },
    {
        id: 17,
        category_id: 3,
        question_text: 'How do you write an IF statement for executing some code if "i" is NOT equal to 5?',
        option_a: 'if (i <> 5)',
        option_b: 'if i != 5 then',
        option_c: 'if (i != 5)',
        option_d: 'if i <> 5:',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'The inequality operator in JavaScript is != (or strict !==). The condition is enclosed in parentheses.'
    },
    {
        id: 18,
        category_id: 3,
        question_text: 'What will the following code return: Boolean(10 > 9)?',
        option_a: 'NaN',
        option_b: 'true',
        option_c: 'false',
        option_d: 'undefined',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'Since 10 is indeed greater than 9, the expression 10 > 9 evaluates to true. Casting it to Boolean returns true.'
    },

    // === Python (python) ===
    {
        id: 19,
        category_id: 4,
        question_text: 'What is the correct syntax to output "Hello World" in Python?',
        option_a: 'p("Hello World")',
        option_b: 'echo "Hello World"',
        option_c: 'print("Hello World")',
        option_d: 'System.out.println("Hello World")',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'In Python, the print() function is used to output text or variables on the console.'
    },
    {
        id: 20,
        category_id: 4,
        question_text: 'How do you insert comments in Python code?',
        option_a: '// This is a comment',
        option_b: '/* This is a comment */',
        option_c: '# This is a comment',
        option_d: '-- This is a comment',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'Python uses the hash character (#) to start writing single-line comments.'
    },
    {
        id: 21,
        category_id: 4,
        question_text: 'Which data type is mutable in Python?',
        option_a: 'tuple',
        option_b: 'list',
        option_c: 'string',
        option_d: 'int',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'Lists are mutable in Python, meaning their elements can be changed. Tuples, strings, and integers are immutable.'
    },
    {
        id: 22,
        category_id: 4,
        question_text: 'How do you create a variable with the numeric value 5 in Python?',
        option_a: 'x = 5',
        option_b: 'int x = 5',
        option_c: 'x = int(5)',
        option_d: 'Both A and C are correct',
        correct_option: 3,
        difficulty: 'Medium',
        explanation: 'Python automatically infers variable types, so x = 5 creates an integer. You can also explicitly cast it with x = int(5).'
    },
    {
        id: 23,
        category_id: 4,
        question_text: 'What is the correct file extension for Python files?',
        option_a: '.pyt',
        option_b: '.py',
        option_c: '.pyw',
        option_d: '.python',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'Python script source files use the .py file extension.'
    },
    {
        id: 24,
        category_id: 4,
        question_text: 'Which operator is used for exponentiation (raising to a power) in Python?',
        option_a: '^',
        option_b: '**',
        option_c: 'pow',
        option_d: '^^',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'The double asterisk (**) is Python\'s exponentiation operator (e.g., 2 ** 3 equals 8).'
    },

    // === Java (java) ===
    {
        id: 25,
        category_id: 5,
        question_text: 'What is the correct statement to print text in Java?',
        option_a: 'print("Hello");',
        option_b: 'System.out.println("Hello");',
        option_c: 'Console.WriteLine("Hello");',
        option_d: 'out.println("Hello");',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'In Java, System.out.println() is standard for outputting text to the console.'
    },
    {
        id: 26,
        category_id: 5,
        question_text: 'Java is short for "JavaScript". True or False?',
        option_a: 'True',
        option_b: 'False',
        option_c: 'They are same language',
        option_d: 'None of the above',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'Java and JavaScript are entirely different programming languages in design, capability, and execution.'
    },
    {
        id: 27,
        category_id: 5,
        question_text: 'Which keyword is used to create a class in Java?',
        option_a: 'className',
        option_b: 'new',
        option_c: 'class',
        option_d: 'struct',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'The class keyword is used to declare a class in Java.'
    },
    {
        id: 28,
        category_id: 5,
        question_text: 'Which data type is used to store text in Java?',
        option_a: 'String',
        option_b: 'char',
        option_c: 'txt',
        option_d: 'string',
        correct_option: 0,
        difficulty: 'Easy',
        explanation: 'String is a built-in Java class used to store text. It is capitalized unlike primitive types.'
    },
    {
        id: 29,
        category_id: 5,
        question_text: 'How do you create a method in Java?',
        option_a: 'myMethod()',
        option_b: 'void myMethod()',
        option_c: 'void myMethod[]',
        option_d: 'create myMethod()',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'A method must declare its return type (or void if it returns nothing) followed by the method name and parentheses.'
    },
    {
        id: 30,
        category_id: 5,
        question_text: 'Which access modifier makes a class member visible only within its own class?',
        option_a: 'public',
        option_b: 'protected',
        option_c: 'default',
        option_d: 'private',
        correct_option: 3,
        difficulty: 'Medium',
        explanation: 'The private modifier specifies that the member can only be accessed in its own class.'
    },

    // === C++ (cpp) ===
    {
        id: 31,
        category_id: 6,
        question_text: 'Which header file must be included to print output to the console in C++?',
        option_a: '<conio.h>',
        option_b: '<stdio.h>',
        option_c: '<iostream>',
        option_d: '<output>',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'The <iostream> header file contains standard input/output stream objects like std::cout.'
    },
    {
        id: 32,
        category_id: 6,
        question_text: 'How do you insert a single-line comment in C++?',
        option_a: '# comment',
        option_b: '// comment',
        option_c: '/* comment',
        option_d: '-- comment',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'C++ uses double forward slashes (//) for single-line comments.'
    },
    {
        id: 33,
        category_id: 6,
        question_text: 'Which operator is used to deallocate memory created using the new operator in C++?',
        option_a: 'free',
        option_b: 'delete',
        option_c: 'remove',
        option_d: 'destruct',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'The delete operator deallocates memory allocated dynamically by the new operator.'
    },
    {
        id: 34,
        category_id: 6,
        question_text: 'What is the size of a double data type in C++ (standard 64-bit systems)?',
        option_a: '2 bytes',
        option_b: '4 bytes',
        option_c: '8 bytes',
        option_d: '16 bytes',
        correct_option: 2,
        difficulty: 'Medium',
        explanation: 'A double precision floating-point number is typically 8 bytes (64 bits) long in C++.'
    },
    {
        id: 35,
        category_id: 6,
        question_text: 'Which of the following is the correct way to declare a constant in C++?',
        option_a: 'const int x = 10;',
        option_b: 'int const x = 10;',
        option_c: '#define x 10',
        option_d: 'All of the above',
        correct_option: 3,
        difficulty: 'Medium',
        explanation: 'All three are valid declarations of constants in C++ (though const int is preferred over #define).'
    },
    {
        id: 36,
        category_id: 6,
        question_text: 'Which OOP concept is achieved by function overloading in C++?',
        option_a: 'Inheritance',
        option_b: 'Polymorphism',
        option_c: 'Encapsulation',
        option_d: 'Abstraction',
        correct_option: 1,
        difficulty: 'Hard',
        explanation: 'Function overloading is a form of compile-time (static) polymorphism, where the same function name behaves differently based on arguments.'
    },

    // === Data Structures (data-structures) ===
    {
        id: 37,
        category_id: 7,
        question_text: 'Which data structure works on a LIFO (Last In First Out) principle?',
        option_a: 'Queue',
        option_b: 'Stack',
        option_c: 'Link List',
        option_d: 'Tree',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'A Stack is a LIFO data structure. The last item pushed onto the stack is the first item popped off.'
    },
    {
        id: 38,
        category_id: 7,
        question_text: 'Which data structure works on a FIFO (First In First Out) principle?',
        option_a: 'Stack',
        option_b: 'Queue',
        option_c: 'Array',
        option_d: 'Binary Tree',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'A Queue works on the FIFO (First In First Out) principle where the first added element is the first to be removed.'
    },
    {
        id: 39,
        category_id: 7,
        question_text: 'What is the time complexity to search an element in a balanced Binary Search Tree (BST)?',
        option_a: 'O(1)',
        option_b: 'O(n)',
        option_c: 'O(log n)',
        option_d: 'O(n log n)',
        correct_option: 2,
        difficulty: 'Medium',
        explanation: 'A balanced BST divides the search space in half at each node, resulting in logarithmic time complexity, O(log n).'
    },
    {
        id: 40,
        category_id: 7,
        question_text: 'In a singly linked list, what is the time complexity to insert a node at the beginning?',
        option_a: 'O(1)',
        option_b: 'O(n)',
        option_c: 'O(log n)',
        option_d: 'O(1) if pointer is given, else O(n)',
        correct_option: 0,
        difficulty: 'Medium',
        explanation: 'Inserting at the head of a linked list only requires updating the new node\'s next pointer and head reference, which is O(1).'
    },
    {
        id: 41,
        category_id: 7,
        question_text: 'Which of the following data structures is non-linear?',
        option_a: 'Stack',
        option_b: 'String',
        option_c: 'Graph',
        option_d: 'Queue',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'Graphs (and trees) are non-linear data structures. Stacks, queues, strings, and arrays are linear.'
    },
    {
        id: 42,
        category_id: 7,
        question_text: 'A hash table uses which function to map keys to indices in an array?',
        option_a: 'Mapping function',
        option_b: 'Hash function',
        option_c: 'Array function',
        option_d: 'Index function',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'A hash function takes a key and computes an integer index that determines where the value should be stored.'
    },

    // === Algorithms (algorithms) ===
    {
        id: 43,
        category_id: 8,
        question_text: 'What is the worst-case time complexity of Bubble Sort?',
        option_a: 'O(n)',
        option_b: 'O(log n)',
        option_c: 'O(n log n)',
        option_d: 'O(n^2)',
        correct_option: 3,
        difficulty: 'Easy',
        explanation: 'Bubble sort requires nested loops comparing adjacent elements, leading to O(n^2) time complexity in the worst case.'
    },
    {
        id: 44,
        category_id: 8,
        question_text: 'Which sorting algorithm has a guaranteed worst-case time complexity of O(n log n)?',
        option_a: 'Quick Sort',
        option_b: 'Merge Sort',
        option_c: 'Bubble Sort',
        option_d: 'Selection Sort',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'Merge sort uses a divide-and-conquer strategy that splits arrays in half (log n steps) and merges them in O(n) time, guaranteeing O(n log n) worst-case performance.'
    },
    {
        id: 45,
        category_id: 8,
        question_text: 'Binary search algorithm requires the array to be in which state?',
        option_a: 'Unsorted',
        option_b: 'Sorted',
        option_c: 'Shuffled',
        option_d: 'Reversed',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'Binary search only works on sorted arrays, as it relies on comparing the target value to the middle element to prune half the search space.'
    },
    {
        id: 46,
        category_id: 8,
        question_text: 'Which algorithmic approach is used in finding the shortest path in a graph using Dijkstra\'s algorithm?',
        option_a: 'Divide and Conquer',
        option_b: 'Dynamic Programming',
        option_c: 'Greedy Algorithm',
        option_d: 'Backtracking',
        correct_option: 2,
        difficulty: 'Hard',
        explanation: 'Dijkstra\'s algorithm is greedy; it repeatedly selects the unvisited vertex with the minimum distance metric to update neighbor paths.'
    },
    {
        id: 47,
        category_id: 8,
        question_text: 'What is the time complexity of searching in a Hash Table in the average case?',
        option_a: 'O(1)',
        option_b: 'O(log n)',
        option_c: 'O(n)',
        option_d: 'O(n^2)',
        correct_option: 0,
        difficulty: 'Easy',
        explanation: 'Average case lookup time in a hash table is O(1) assuming a uniform distribution of keys and constant-time hashing.'
    },
    {
        id: 48,
        category_id: 8,
        question_text: 'Which algorithm is used to find the Minimum Spanning Tree of a graph?',
        option_a: 'Dijkstra\'s Algorithm',
        option_b: 'Kruskal\'s Algorithm',
        option_c: 'Floyd-Warshall Algorithm',
        option_d: 'Bellman-Ford Algorithm',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'Kruskal\'s and Prim\'s algorithms are standard greedy algorithms used to find the Minimum Spanning Tree (MST) of a weighted graph.'
    },

    // === Operating Systems (operating-systems) ===
    {
        id: 49,
        category_id: 9,
        question_text: 'What is the main purpose of an Operating System?',
        option_a: 'To write computer programs',
        option_b: 'To run database queries',
        option_c: 'To manage hardware resources and act as interface between user and hardware',
        option_d: 'To compile code libraries',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'An operating system manages system resources (CPU, memory, devices) and provides a interface for software to execute.'
    },
    {
        id: 50,
        category_id: 9,
        question_text: 'Which of the following is NOT a state in a process life cycle?',
        option_a: 'Ready',
        option_b: 'Running',
        option_c: 'Waiting',
        option_d: 'Terminating',
        correct_option: 3,
        difficulty: 'Medium',
        explanation: 'The standard states are New, Ready, Running, Waiting, and Terminated. "Terminating" is the action of closing, but the state is "Terminated".'
    },
    {
        id: 51,
        category_id: 9,
        question_text: 'What is virtual memory?',
        option_a: 'Extremely fast cache memory on CPU',
        option_b: 'Memory storage on cloud servers',
        option_c: 'A technique that uses secondary storage (HDD/SSD) to simulate additional RAM',
        option_d: 'A type of ROM memory',
        correct_option: 2,
        difficulty: 'Medium',
        explanation: 'Virtual memory maps virtual addresses used by programs to physical addresses in RAM or swap space on disk, extending RAM capacity.'
    },
    {
        id: 52,
        category_id: 9,
        question_text: 'What is a deadlock in an operating system?',
        option_a: 'When the system runs out of power',
        option_b: 'A situation where two or more processes are blocked forever, waiting for resources held by each other',
        option_c: 'When the hard drive crashes',
        option_d: 'A programming error in user applications',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'A deadlock occurs when a set of processes are blocked because each process is holding a resource and waiting for another resource held by some other process.'
    },
    {
        id: 53,
        category_id: 9,
        question_text: 'Which scheduling algorithm is non-preemptive?',
        option_a: 'Round Robin',
        option_b: 'Shortest Job First (SJF) standard',
        option_c: 'Priority Scheduling (preemptive version)',
        option_d: 'Multi-level Queue Scheduling',
        correct_option: 1,
        difficulty: 'Hard',
        explanation: 'Standard SJF is non-preemptive. Once a job is allocated the CPU, it keeps it until it terminates or blocks. Its preemptive counterpart is Shortest Remaining Time First (SRTF).'
    },
    {
        id: 54,
        category_id: 9,
        question_text: 'What is "thrashing" in operating systems?',
        option_a: 'Deleting corrupted system files',
        option_b: 'A condition where the CPU spends more time paging than executing processes',
        option_c: 'Physical vibrations from hard drives',
        option_d: 'A type of cyber security attack',
        correct_option: 1,
        difficulty: 'Hard',
        explanation: 'Thrashing occurs when virtual memory is over-committed, and pages are continuously swapped in and out of RAM, leaving no CPU time for actual execution.'
    },

    // === DBMS (dbms) ===
    {
        id: 55,
        category_id: 10,
        question_text: 'What does SQL stand for?',
        option_a: 'Structured Query Language',
        option_b: 'Strong Query Language',
        option_c: 'Simple Query Language',
        option_d: 'Sequential Query Language',
        correct_option: 0,
        difficulty: 'Easy',
        explanation: 'SQL stands for Structured Query Language. It is used to communicate with and manipulate relational databases.'
    },
    {
        id: 56,
        category_id: 10,
        question_text: 'In database systems, what does the "A" in ACID properties stand for?',
        option_a: 'Algorithm',
        option_b: 'Automation',
        option_c: 'Atomicity',
        option_d: 'Access',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'ACID stands for Atomicity, Consistency, Isolation, and Durability. Atomicity ensures a transaction is all-or-nothing.'
    },
    {
        id: 57,
        category_id: 10,
        question_text: 'Which SQL constraint uniquely identifies each record in a database table?',
        option_a: 'FOREIGN KEY',
        option_b: 'UNIQUE',
        option_c: 'PRIMARY KEY',
        option_d: 'NOT NULL',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'A Primary Key constraint uniquely identifies each row in a database table. It must contain unique, non-null values.'
    },
    {
        id: 58,
        category_id: 10,
        question_text: 'What is normalization in DBMS?',
        option_a: 'Increasing the size of tables',
        option_b: 'Structuring data to reduce redundancy and improve data integrity',
        option_c: 'Converting non-SQL databases into SQL',
        option_d: 'Taking backups of the database files',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'Normalization is the systematic process of organizing data in a database into multiple tables to eliminate duplicate data and dependencies.'
    },
    {
        id: 59,
        category_id: 10,
        question_text: 'Which JOIN returns all records when there is a match in either left or right table?',
        option_a: 'INNER JOIN',
        option_b: 'LEFT JOIN',
        option_c: 'RIGHT JOIN',
        option_d: 'FULL OUTER JOIN',
        correct_option: 3,
        difficulty: 'Medium',
        explanation: 'FULL OUTER JOIN combines the results of both LEFT and RIGHT joins, showing all records where there is a match in either table.'
    },
    {
        id: 60,
        category_id: 10,
        question_text: 'What is the purpose of a database Index?',
        option_a: 'To encrypt data columns',
        option_b: 'To prevent data modification',
        option_c: 'To speed up data retrieval operations',
        option_d: 'To count total records',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'An index is a data structure (like a B-Tree) that speeds up data query retrieval on a table at the expense of additional write times.'
    },

    // === Computer Networks (computer-networks) ===
    {
        id: 61,
        category_id: 11,
        question_text: 'What does IP stand for in IP Address?',
        option_a: 'Intranet Protocol',
        option_b: 'Information Protocol',
        option_c: 'Internet Protocol',
        option_d: 'Internal Protocol',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'IP stands for Internet Protocol. An IP address is a numerical label assigned to each device on a computer network.'
    },
    {
        id: 62,
        category_id: 11,
        question_text: 'How many layers are in the OSI Reference Model?',
        option_a: '5 layers',
        option_b: '7 layers',
        option_c: '4 layers',
        option_d: '6 layers',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'The OSI model has 7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.'
    },
    {
        id: 63,
        category_id: 11,
        question_text: 'Which protocol is used to translate domain names (like google.com) into IP addresses?',
        option_a: 'HTTP',
        option_b: 'FTP',
        option_c: 'DNS',
        option_d: 'DHCP',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'DNS (Domain Name System) acts as the phonebook of the Internet, translating user-friendly domain names to machine-readable IP addresses.'
    },
    {
        id: 64,
        category_id: 11,
        question_text: 'What is the main difference between TCP and UDP?',
        option_a: 'TCP is wireless, UDP is wired',
        option_b: 'TCP is connection-oriented and reliable, UDP is connectionless and faster',
        option_c: 'TCP operates on Physical layer, UDP on Network layer',
        option_d: 'UDP is more secure than TCP',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'TCP guarantees delivery of packets via handshakes and acknowledgments, whereas UDP broadcasts packets without confirmation, reducing overhead.'
    },
    {
        id: 65,
        category_id: 11,
        question_text: 'What is the default port number for HTTP requests?',
        option_a: '21',
        option_b: '80',
        option_c: '443',
        option_d: '8080',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'HTTP runs over port 80 by default. Secure HTTP (HTTPS) runs over port 443.'
    },
    {
        id: 66,
        category_id: 11,
        question_text: 'Which layer of the OSI model does a router operate on?',
        option_a: 'Data Link Layer',
        option_b: 'Network Layer',
        option_c: 'Transport Layer',
        option_d: 'Physical Layer',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'Routers route traffic across networks using IP addresses, which belong to Layer 3, the Network Layer.'
    },

    // === Quantitative Aptitude (quantitative-aptitude) ===
    {
        id: 67,
        category_id: 12,
        question_text: 'Find the average of first 40 natural numbers.',
        option_a: '20',
        option_b: '20.5',
        option_c: '21',
        option_d: '21.5',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'The sum of first n natural numbers is n*(n+1)/2. The average is (n+1)/2. For n=40, average is (40+1)/2 = 20.5.'
    },
    {
        id: 68,
        category_id: 12,
        question_text: 'A train 120m long passes a telegraph post in 6 seconds. What is the speed of the train in km/hr?',
        option_a: '72 km/hr',
        option_b: '60 km/hr',
        option_c: '54 km/hr',
        option_d: '80 km/hr',
        correct_option: 0,
        difficulty: 'Medium',
        explanation: 'Speed = Distance / Time = 120 / 6 = 20 m/s. To convert to km/hr, multiply by 18/5: 20 * 18/5 = 72 km/hr.'
    },
    {
        id: 69,
        category_id: 12,
        question_text: 'If 15% of x is equal to 20% of y, then x : y is equal to:',
        option_a: '3 : 4',
        option_b: '4 : 3',
        option_c: '15 : 20',
        option_d: '3 : 5',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: '0.15 * x = 0.20 * y => x/y = 0.20 / 0.15 = 20/15 = 4/3. So x : y = 4 : 3.'
    },
    {
        id: 70,
        category_id: 12,
        question_text: 'A sum of money doubles itself in 10 years at simple interest. In how many years will it triple itself?',
        option_a: '15 years',
        option_b: '20 years',
        option_c: '30 years',
        option_d: '25 years',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'Let Principal be P. Doubles in 10 yrs means Simple Interest earned = P in 10 yrs. To triple, SI earned must be 2P. Since SI is proportional to time, earning 2P will take 2 * 10 = 20 years.'
    },
    {
        id: 71,
        category_id: 12,
        question_text: 'Two numbers are in the ratio 3 : 5. If their HCF is 12, what is their LCM?',
        option_a: '180',
        option_b: '240',
        option_c: '360',
        option_d: '120',
        correct_option: 0,
        difficulty: 'Hard',
        explanation: 'Let the numbers be 3x and 5x. Their HCF is x, so x = 12. The numbers are 36 and 60. LCM of 3x and 5x is 15x. 15 * 12 = 180.'
    },
    {
        id: 72,
        category_id: 12,
        question_text: 'A shopkeeper sells an item for $240 at a loss of 20%. What should be the selling price to gain 10%?',
        option_a: '$300',
        option_b: '$330',
        option_c: '$275',
        option_d: '$310',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'Selling price of $240 represents 80% of Cost Price. So CP = 240 / 0.8 = $300. To gain 10%, new SP = 300 * 1.1 = $330.'
    },

    // === Logical Reasoning (logical-reasoning) ===
    {
        id: 73,
        category_id: 13,
        question_text: 'Which number should come next in the pattern: 2, 4, 8, 16, 32, ...?',
        option_a: '48',
        option_b: '64',
        option_c: '50',
        option_d: '56',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'Each term is multiplied by 2 to get the next term. 32 * 2 = 64.'
    },
    {
        id: 74,
        category_id: 13,
        question_text: 'If CAT is coded as 3120, how is DOG coded?',
        option_a: '4157',
        option_b: '4167',
        option_c: '3157',
        option_d: '4517',
        correct_option: 0,
        difficulty: 'Easy',
        explanation: 'Each letter is replaced by its alphabetical position: C=3, A=1, T=20 (3120). For DOG: D=4, O=15, G=7 (4157).'
    },
    {
        id: 75,
        category_id: 13,
        question_text: 'Pointing to a photograph, a man said, "I have no brother or sister, but that man\'s father is my father\'s son." Whose photograph was it?',
        option_a: 'His father\'s',
        option_b: 'His nephew\'s',
        option_c: 'His son\'s',
        option_d: 'His own',
        correct_option: 2,
        difficulty: 'Medium',
        explanation: '"My father\'s son" is the speaker himself (since he has no siblings). So, "that man\'s father is the speaker". Thus, the photo is of the speaker\'s son.'
    },
    {
        id: 76,
        category_id: 13,
        question_text: 'Find the odd one out: Apple, Orange, Potato, Grape.',
        option_a: 'Apple',
        option_b: 'Orange',
        option_c: 'Potato',
        option_d: 'Grape',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'Apple, Orange, and Grape are fruits that grow on trees/vines. Potato is a tuber vegetable that grows underground.'
    },
    {
        id: 77,
        category_id: 13,
        question_text: 'In a class, Rohan is 14th from the top and 26th from the bottom. How many students are there in the class?',
        option_a: '40',
        option_b: '39',
        option_c: '38',
        option_d: '41',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'Total students = (Rank from top + Rank from bottom) - 1 = (14 + 26) - 1 = 39.'
    },
    {
        id: 78,
        category_id: 13,
        question_text: 'Look at this series: U32, V29, _, X23, Y20. What should fill the blank?',
        option_a: 'W26',
        option_b: 'W25',
        option_c: 'I26',
        option_d: 'W28',
        correct_option: 0,
        difficulty: 'Medium',
        explanation: 'Letters increase alphabetically: U, V, W, X, Y. Numbers decrease by 3: 32, 29, 26, 23, 20. The missing term is W26.'
    },

    // === Verbal Ability (verbal-ability) ===
    {
        id: 79,
        category_id: 14,
        question_text: 'Choose the word that is a synonym of "ABANDON":',
        option_a: 'Keep',
        option_b: 'Forsake',
        option_c: 'Adopt',
        option_d: 'Cherish',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: '"Abandon" means to leave completely or desert. "Forsake" is a synonym meaning to renounce or give up.'
    },
    {
        id: 80,
        category_id: 14,
        question_text: 'Choose the word that is antonym of "GIANT":',
        option_a: 'Huge',
        option_b: 'Dwarf',
        option_c: 'Monster',
        option_d: 'Heavy',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: '"Giant" refers to something extremely large. "Dwarf" refers to something unusually small, making it the antonym.'
    },
    {
        id: 81,
        category_id: 14,
        question_text: 'Complete the sentence: "The panel was divided ______ their opinions."',
        option_a: 'in',
        option_b: 'between',
        option_c: 'among',
        option_d: 'with',
        correct_option: 0,
        difficulty: 'Medium',
        explanation: 'The correct idiom is "divided in" when referring to opinions or states of mind.'
    },
    {
        id: 82,
        category_id: 14,
        question_text: 'Identify the misspelt word:',
        option_a: 'Calendar',
        option_b: 'Receive',
        option_c: 'Separate',
        option_d: 'Occured',
        correct_option: 3,
        difficulty: 'Medium',
        explanation: 'The correct spelling is "occurred" with double \'r\'.'
    },
    {
        id: 83,
        category_id: 14,
        question_text: 'Choose the option that matches the analogy: "Scribble : Write" is like:',
        option_a: 'Stammer : Speak',
        option_b: 'Walk : Run',
        option_c: 'Draw : Paint',
        option_d: 'Read : Learn',
        correct_option: 0,
        difficulty: 'Hard',
        explanation: 'Scribbling is a hasty, careless, or messy way of writing. Stammering is a halting, repetitive, or clumsy way of speaking.'
    },
    {
        id: 84,
        category_id: 14,
        question_text: 'What is the meaning of the idiom "Burn the midnight oil"?',
        option_a: 'To waste fuel',
        option_b: 'To work or study late into the night',
        option_c: 'To cause an accident',
        option_d: 'To wake up early',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: '"Burn the midnight oil" means to work, read, or study late into the night.'
    },

    // === Machine Learning (machine-learning) ===
    {
        id: 85,
        category_id: 15,
        question_text: 'Which of the following is an example of supervised learning?',
        option_a: 'K-Means Clustering',
        option_b: 'Linear Regression',
        option_c: 'Apriori Algorithm',
        option_d: 'Principal Component Analysis (PCA)',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'Linear Regression requires labeled target outputs, making it a supervised learning algorithm. K-Means, Apriori, and PCA are unsupervised.'
    },
    {
        id: 86,
        category_id: 15,
        question_text: 'What is the primary goal of regularization in machine learning?',
        option_a: 'To speed up training time',
        option_b: 'To prevent overfitting by penalizing complexity',
        option_c: 'To clean up missing values in data',
        option_d: 'To normalize the input features',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'Regularization (like L1/L2) adds a penalty term to the loss function to discourage learning overly complex models, preventing overfitting.'
    },
    {
        id: 87,
        category_id: 15,
        question_text: 'What does the term "bias-variance tradeoff" refer to?',
        option_a: 'Tradeoff between training speed and prediction accuracy',
        option_b: 'Tradeoff between model simplicity (high bias) and model sensitivity to training noise (high variance)',
        option_c: 'Choosing between CPU and GPU training',
        option_d: 'Tradeoff between memory size and dataset size',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'Simplifying a model increases bias but reduces variance; making it complex reduces bias but increases variance. Finding the sweet spot is the tradeoff.'
    },
    {
        id: 88,
        category_id: 15,
        question_text: 'Which metric is most appropriate for evaluating a classification model with highly imbalanced classes?',
        option_a: 'Accuracy',
        option_b: 'Mean Squared Error (MSE)',
        option_c: 'F1-Score',
        option_d: 'R-squared',
        correct_option: 2,
        difficulty: 'Medium',
        explanation: 'Accuracy can be misleading on imbalanced datasets. F1-Score combines precision and recall, providing a better measure of performance for minority classes.'
    },
    {
        id: 89,
        category_id: 15,
        question_text: 'Which algorithm is based on the Bayes Theorem of probability?',
        option_a: 'Support Vector Machines (SVM)',
        option_b: 'Random Forest',
        option_c: 'Naive Bayes',
        option_d: 'K-Nearest Neighbors (KNN)',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'Naive Bayes classifiers are a family of simple probabilistic classifiers based on applying Bayes\' theorem with strong (naive) independence assumptions.'
    },
    {
        id: 90,
        category_id: 15,
        question_text: 'What is the purpose of Principal Component Analysis (PCA)?',
        option_a: 'To classify images',
        option_b: 'To reduce the dimensionality of a dataset while preserving variance',
        option_c: 'To train deep neural networks',
        option_d: 'To perform text sentiment analysis',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'PCA is an unsupervised technique used to project high-dimensional data onto a lower-dimensional space, retaining as much variance as possible.'
    },

    // === Deep Learning (deep-learning) ===
    {
        id: 91,
        category_id: 16,
        question_text: 'Which activation function outputs values in the range [0, 1]?',
        option_a: 'ReLU',
        option_b: 'Tanh',
        option_c: 'Sigmoid',
        option_d: 'Leaky ReLU',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'The Sigmoid activation function maps any real-valued number into a range between 0 and 1, simulating probabilities.'
    },
    {
        id: 92,
        category_id: 16,
        question_text: 'What is the vanishing gradient problem in deep neural networks?',
        option_a: 'Gradients grow exponentially during backpropagation',
        option_b: 'Gradients become extremely small, preventing early layers from updating weights',
        option_c: 'When weights are initialized to zero',
        option_d: 'When the learning rate is too high',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'As gradients are backpropagated through many layers, repeated multiplication of small numbers (like Sigmoid derivatives) makes gradients vanish, halting learning in early layers.'
    },
    {
        id: 93,
        category_id: 16,
        question_text: 'Which neural network architecture is best suited for image classification tasks?',
        option_a: 'Recurrent Neural Networks (RNN)',
        option_b: 'Convolutional Neural Networks (CNN)',
        option_c: 'Generative Adversarial Networks (GAN)',
        option_d: 'Transformer Networks',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'CNNs use spatial convolutions that extract local features (edges, textures, shapes), making them highly effective for image processing.'
    },
    {
        id: 94,
        category_id: 16,
        question_text: 'What is the purpose of a pooling layer in a CNN?',
        option_a: 'To increase the number of channels',
        option_b: 'To add non-linearity to the network',
        option_c: 'To reduce the spatial size of representation, reducing parameters and computations',
        option_d: 'To normalize the weights of the model',
        correct_option: 2,
        difficulty: 'Medium',
        explanation: 'Pooling layers (like Max Pooling) downsample the height and width of feature maps, making the network invariant to small shifts and reducing memory footprint.'
    },
    {
        id: 95,
        category_id: 16,
        question_text: 'What does "Epoch" refer to in training deep models?',
        option_a: 'One forward pass of a single batch',
        option_b: 'One complete pass through the entire training dataset',
        option_c: 'Updating weights using gradient descent',
        option_d: 'The time taken to train one layer',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'An epoch represents training the neural network with all the training data for one cycle.'
    },
    {
        id: 96,
        category_id: 16,
        question_text: 'Which optimization algorithm adapts learning rates for each parameter individually based on historical gradients?',
        option_a: 'Stochastic Gradient Descent (SGD)',
        option_b: 'Momentum',
        option_c: 'Adam',
        option_d: 'Nesterov Accelerated Gradient',
        correct_option: 2,
        difficulty: 'Hard',
        explanation: 'Adam (Adaptive Moment Estimation) combines ideas from RMSProp and Momentum, adapting learning rates per-parameter using estimates of first and second moments of gradients.'
    },

    // === NLP (nlp) ===
    {
        id: 97,
        category_id: 17,
        question_text: 'What does tokenization refer to in Natural Language Processing?',
        option_a: 'Converting text to lowercase',
        option_b: 'Splitting text into individual words, phrases, or symbols (tokens)',
        option_c: 'Replacing words with synonyms',
        option_d: 'Tagging parts of speech',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'Tokenization is the foundational process of chopping a character sequence into pieces called tokens (often words or subwords).'
    },
    {
        id: 98,
        category_id: 17,
        question_text: 'What is the process of reducing a word to its base or dictionary form called?',
        option_a: 'Stemming',
        option_b: 'Lemmatization',
        option_c: 'Tokenization',
        option_d: 'Parsing',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'Lemmatization uses vocabulary and morphological analysis to return the dictionary form (lemma). Stemming is a cruder heuristic that chops off endings.'
    },
    {
        id: 99,
        category_id: 17,
        question_text: 'In NLP, what are "Stop Words"?',
        option_a: 'Words that represent punctuation',
        option_b: 'Rare words that should be ignored',
        option_c: 'Commonly used words (like "the", "is", "at") filtered out before processing text',
        option_d: 'Words that trigger system commands',
        correct_option: 2,
        difficulty: 'Easy',
        explanation: 'Stop words are highly frequent words in a language that carry little semantic value for tasks like classification or retrieval, and are often discarded.'
    },
    {
        id: 100,
        category_id: 17,
        question_text: 'Which model maps words to dense vectors of real numbers representing their semantic meaning in space?',
        option_a: 'TF-IDF',
        option_b: 'Word2Vec',
        option_c: 'Bag of Words',
        option_d: 'N-grams',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'Word2Vec learns distributed representations of words by predicting neighboring context words, encoding semantic similarity as geometric proximity.'
    },
    {
        id: 101,
        category_id: 17,
        question_text: 'What is the key mechanism introduced by the Transformer model architecture?',
        option_a: 'Recurrent loops',
        option_b: 'Self-Attention',
        option_c: 'Pooling kernels',
        option_d: 'Feedback connections',
        correct_option: 1,
        difficulty: 'Hard',
        explanation: 'The Self-Attention mechanism allows the model to look at other words in the input sequence to help compute a better representation for a given word.'
    },
    {
        id: 102,
        category_id: 17,
        question_text: 'What does BLEU score measure?',
        option_a: 'Sentiment intensity in text',
        option_b: 'Accuracy of text classification',
        option_c: 'Quality of machine-translated text compared to human reference translations',
        option_d: 'Syntactic parsing correctness',
        correct_option: 2,
        difficulty: 'Hard',
        explanation: 'BLEU (Bilingual Evaluation Understudy) measures the overlap of n-grams between machine translation outputs and human references.'
    },

    // === Generative AI (generative-ai) ===
    {
        id: 103,
        category_id: 18,
        question_text: 'What does LLM stand for in Generative AI?',
        option_a: 'Large Language Model',
        option_b: 'Linear Learning Machine',
        option_c: 'Logical Language Mapper',
        option_d: 'Latent Language Module',
        correct_option: 0,
        difficulty: 'Easy',
        explanation: 'LLM stands for Large Language Model, representing deep neural networks trained on massive corpora of text to generate natural text.'
    },
    {
        id: 104,
        category_id: 18,
        question_text: 'Which model type is used to generate images from text descriptions (e.g., Stable Diffusion, Midjourney)?',
        option_a: 'Recurrent Networks',
        option_b: 'Diffusion Models',
        option_c: 'Linear Classifiers',
        option_d: 'Support Vector Machines',
        correct_option: 1,
        difficulty: 'Medium',
        explanation: 'Diffusion models generate data by iteratively removing noise from a starting random noise array, guided by text embeddings.'
    },
    {
        id: 105,
        category_id: 18,
        question_text: 'What is "hallucination" in the context of Large Language Models?',
        option_a: 'When the model runs out of memory',
        option_b: 'When the model generates fluent-sounding but factually incorrect or nonsensical outputs',
        option_c: 'When the model outputs text in a different language',
        option_d: 'A hardware failure on GPU servers',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'Hallucination occurs when an LLM fabricates facts, numbers, or sources that look plausible but are entirely fake.'
    },
    {
        id: 106,
        category_id: 18,
        question_text: 'In Generative AI, what is "prompt engineering"?',
        option_a: 'Writing low-level code to optimize GPU kernels',
        option_b: 'Designing and refining inputs (prompts) to guide LLMs toward desired outputs',
        option_c: 'Building databases of text prompts',
        option_d: 'Evaluating the carbon footprint of AI models',
        correct_option: 1,
        difficulty: 'Easy',
        explanation: 'Prompt engineering is the practice of crafting, structuring, and formatting instructions to direct language models to perform specific tasks accurately.'
    },
    {
        id: 107,
        category_id: 18,
        question_text: 'Which technique is commonly used to align LLMs with human values and preferences after pre-training?',
        option_a: 'SGD optimization',
        option_b: 'RLHF (Reinforcement Learning from Human Feedback)',
        option_c: 'Backpropagation only',
        option_d: 'L1 Regularization',
        correct_option: 1,
        difficulty: 'Hard',
        explanation: 'RLHF uses human ratings of model responses to train a reward model, which is then used to fine-tune the LLM using reinforcement learning.'
    },
    {
        id: 108,
        category_id: 18,
        question_text: 'What does "Temperature" parameter control during LLM text generation?',
        option_a: 'The physical temperature of GPUs',
        option_b: 'The vocabulary size of the model',
        option_c: 'The randomness or creativity of the generated output',
        option_d: 'The speed of tokens generation',
        correct_option: 2,
        difficulty: 'Medium',
        explanation: 'Temperature scales logit probabilities. Low temperature makes outputs deterministic and repetitive; high temperature makes them creative and random.'
    }
];

// ================= LOCAL STORAGE DATABASE SERVICE =================
const dbService = {
    // Hashes string using browser native Web Crypto SHA-256 (returns Hex string)
    hash: async function(str) {
        if (!str) return '';
        try {
            const utf8 = new TextEncoder().encode(str.trim().toLowerCase());
            const hashBuffer = await crypto.subtle.digest('SHA-256', utf8);
            const hashArray = Array.from(new Uint8Array(hashBuffer));
            return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        } catch (e) {
            // Fallback basic hash if crypto subtle isn't available (e.g. non-secure local HTTP context)
            let hash = 0;
            for (let i = 0; i < str.length; i++) {
                const char = str.charCodeAt(i);
                hash = (hash << 5) - hash + char;
                hash = hash & hash;
            }
            return 'fb_' + Math.abs(hash).toString(16);
        }
    },

    // Seed initial data if not present
    init: async function() {
        if (!localStorage.getItem('quiznova_users')) {
            // Seed Admin User (admin / AdminPassword123)
            // Hashing credentials
            const adminPasswordHash = await this.hash('AdminPassword123');
            const adminAnswerHash = await this.hash('nova-admin-2026');
            
            const defaultAdmin = {
                id: 1,
                username: 'admin',
                email: 'admin@quiznova.com',
                passwordHash: adminPasswordHash,
                securityQuestion: 'What is the default admin token?',
                securityAnswerHash: adminAnswerHash,
                isAdmin: true,
                createdAt: new Date().toISOString()
            };
            
            localStorage.setItem('quiznova_users', JSON.stringify([defaultAdmin]));
        }

        if (!localStorage.getItem('quiznova_categories')) {
            localStorage.setItem('quiznova_categories', JSON.stringify(SEED_CATEGORIES));
        }

        if (!localStorage.getItem('quiznova_questions')) {
            localStorage.setItem('quiznova_questions', JSON.stringify(SEED_QUESTIONS));
        }

        if (!localStorage.getItem('quiznova_attempts')) {
            localStorage.setItem('quiznova_attempts', JSON.stringify([]));
        }

        if (!localStorage.getItem('quiznova_bookmarks')) {
            localStorage.setItem('quiznova_bookmarks', JSON.stringify([]));
        }
    },

    // Get table records
    getUsers: function() {
        return JSON.parse(localStorage.getItem('quiznova_users') || '[]');
    },
    getQuestions: function() {
        return JSON.parse(localStorage.getItem('quiznova_questions') || '[]');
    },
    getCategories: function() {
        return JSON.parse(localStorage.getItem('quiznova_categories') || '[]');
    },
    getAttempts: function() {
        return JSON.parse(localStorage.getItem('quiznova_attempts') || '[]');
    },
    getBookmarks: function() {
        return JSON.parse(localStorage.getItem('quiznova_bookmarks') || '[]');
    },

    // User Authentication actions
    register: async function(username, email, password, securityQuestion, securityAnswer) {
        const users = this.getUsers();
        const cleanUsername = username.trim();
        const cleanEmail = email.trim().toLowerCase();

        // Duplication Checks
        const exists = users.find(u => u.username.toLowerCase() === cleanUsername.toLowerCase() || u.email.toLowerCase() === cleanEmail);
        if (exists) {
            throw new Error('Username or email already registered.');
        }

        const passwordHash = await this.hash(password);
        const securityAnswerHash = await this.hash(securityAnswer);

        const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
        const newUser = {
            id: newId,
            username: cleanUsername,
            email: cleanEmail,
            passwordHash,
            securityQuestion,
            securityAnswerHash,
            isAdmin: false,
            createdAt: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('quiznova_users', JSON.stringify(users));
        return { message: 'Registration successful! You can now log in.', userId: newId };
    },

    login: async function(loginIdentifier, password) {
        const users = this.getUsers();
        const cleanId = loginIdentifier.trim().toLowerCase();
        const passwordHash = await this.hash(password);

        const user = users.find(u => u.username.toLowerCase() === cleanId || u.email.toLowerCase() === cleanId);
        if (!user || user.passwordHash !== passwordHash) {
            throw new Error('Invalid username/email or password.');
        }

        // Return user session payload (exclude hashes for security)
        return {
            message: 'Login successful!',
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                isAdmin: !!user.isAdmin
            }
        };
    },

    getSecurityQuestion: function(loginIdentifier) {
        const users = this.getUsers();
        const cleanId = loginIdentifier.trim().toLowerCase();

        const user = users.find(u => u.username.toLowerCase() === cleanId || u.email.toLowerCase() === cleanId);
        if (!user) {
            throw new Error('No account found with that username or email.');
        }
        return { securityQuestion: user.security_question || user.securityQuestion };
    },

    resetPassword: async function(loginIdentifier, securityAnswer, newPassword) {
        const users = this.getUsers();
        const cleanId = loginIdentifier.trim().toLowerCase();
        const answerHash = await this.hash(securityAnswer);

        const userIdx = users.findIndex(u => u.username.toLowerCase() === cleanId || u.email.toLowerCase() === cleanId);
        if (userIdx === -1) {
            throw new Error('No account found with that username or email.');
        }

        const user = users[userIdx];
        const correctHash = user.securityAnswerHash || user.security_answer_hash;

        if (correctHash !== answerHash) {
            throw new Error('Incorrect security answer.');
        }

        user.passwordHash = await this.hash(newPassword);
        users[userIdx] = user;
        
        localStorage.setItem('quiznova_users', JSON.stringify(users));
        return { message: 'Password reset successful! You can now log in.' };
    },

    // Gameplay: Fetch random questions with matching area fallback
    getRandomQuestions: function(categorySlug, limit, difficulty, currentUserId) {
        const questions = this.getQuestions();
        const categories = this.getCategories();
        const bookmarks = this.getBookmarks();

        const category = categories.find(c => c.slug === categorySlug);
        if (!category) {
            throw new Error('Category not found.');
        }

        const limitInt = parseInt(limit);
        const userBookmarksSet = new Set(
            bookmarks.filter(b => b.userId === currentUserId).map(b => b.questionId)
        );

        const questionsMap = new Map();

        // Helper to append distinct questions
        const appendQuestions = (list) => {
            // Shuffle list to randomize
            const shuffled = [...list].sort(() => 0.5 - Math.random());
            for (const q of shuffled) {
                if (questionsMap.size >= limitInt) break;
                if (!questionsMap.has(q.id)) {
                    questionsMap.set(q.id, q);
                }
            }
        };

        // Query 1: Exact category match, matching difficulty (if specified)
        let set1 = questions.filter(q => q.category_id === category.id);
        if (difficulty && difficulty !== 'Any') {
            set1 = set1.filter(q => q.difficulty === difficulty);
        }
        appendQuestions(set1);

        // Query 2: Exact category match, any difficulty (fallback if chosen difficulty runs out)
        if (questionsMap.size < limitInt && difficulty && difficulty !== 'Any') {
            const set2 = questions.filter(q => q.category_id === category.id);
            appendQuestions(set2);
        }

        // Query 3: Same area, other categories, matching difficulty (fallback)
        if (questionsMap.size < limitInt) {
            const siblingCategories = categories.filter(c => c.area === category.area && c.id !== category.id);
            const siblingIds = siblingCategories.map(c => c.id);
            
            let set3 = questions.filter(q => siblingIds.includes(q.category_id));
            if (difficulty && difficulty !== 'Any') {
                set3 = set3.filter(q => q.difficulty === difficulty);
            }
            appendQuestions(set3);
        }

        // Query 4: Same area, other categories, any difficulty (fallback)
        if (questionsMap.size < limitInt) {
            const siblingCategories = categories.filter(c => c.area === category.area && c.id !== category.id);
            const siblingIds = siblingCategories.map(c => c.id);
            const set4 = questions.filter(q => siblingIds.includes(q.category_id));
            appendQuestions(set4);
        }

        // Convert Map values to array and shuffle the final list to mix sibling categories
        const finalQuestions = Array.from(questionsMap.values()).sort(() => 0.5 - Math.random());

        // Map fields to match active gameplay requirements
        return finalQuestions.map(q => ({
            id: q.id,
            question: q.question_text || q.questionText,
            options: [q.option_a || q.optionA, q.option_b || q.optionB, q.option_c || q.optionC, q.option_d || q.optionD],
            correct: q.correct_option !== undefined ? q.correct_option : q.correctOption,
            difficulty: q.difficulty,
            explanation: q.explanation,
            isBookmarked: userBookmarksSet.has(q.id)
        }));
    },

    // Bookmarks Toggle
    toggleBookmark: function(userId, questionId) {
        let bookmarks = this.getBookmarks();
        const index = bookmarks.findIndex(b => b.userId === userId && b.questionId === questionId);

        let bookmarked = false;
        if (index > -1) {
            bookmarks.splice(index, 1);
        } else {
            bookmarks.push({ userId, questionId });
            bookmarked = true;
        }

        localStorage.setItem('quiznova_bookmarks', JSON.stringify(bookmarks));
        return { bookmarked, message: bookmarked ? 'Question saved to bookmarks.' : 'Question removed.' };
    },

    getUserBookmarks: function(userId) {
        const bookmarks = this.getBookmarks();
        const questions = this.getQuestions();
        const categories = this.getCategories();

        const userBookmarks = bookmarks.filter(b => b.userId === userId);
        const bookmarkedQuestionIds = userBookmarks.map(b => b.questionId);

        const rows = questions.filter(q => bookmarkedQuestionIds.includes(q.id));
        
        return rows.map(q => {
            const cat = categories.find(c => c.id === q.category_id);
            return {
                id: q.id,
                question: q.question_text || q.questionText,
                options: [q.option_a || q.optionA, q.option_b || q.optionB, q.option_c || q.optionC, q.option_d || q.optionD],
                correct: q.correct_option !== undefined ? q.correct_option : q.correctOption,
                difficulty: q.difficulty,
                explanation: q.explanation,
                categoryName: cat ? cat.name : 'Unknown',
                categorySlug: cat ? cat.slug : 'unknown'
            };
        });
    },

    // Quiz score attempts
    recordAttempt: function(userId, categorySlug, score, maxScore, accuracy) {
        const attempts = this.getAttempts();
        const categories = this.getCategories();
        
        const cat = categories.find(c => c.slug === categorySlug);
        if (!cat) throw new Error('Category not found.');

        const newId = attempts.length > 0 ? Math.max(...attempts.map(a => a.id)) + 1 : 1;
        const newAttempt = {
            id: newId,
            userId,
            categoryId: cat.id,
            score,
            maxScore,
            accuracy,
            completedAt: new Date().toISOString()
        };

        attempts.push(newAttempt);
        localStorage.setItem('quiznova_attempts', JSON.stringify(attempts));
        return { message: 'Quiz attempt saved successfully.', attemptId: newId };
    },

    getUserHistory: function(userId) {
        const attempts = this.getAttempts();
        const categories = this.getCategories();

        const userAttempts = attempts.filter(a => a.userId === userId);
        userAttempts.sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt)); // chronological descending

        return userAttempts.map(a => {
            const cat = categories.find(c => c.id === a.categoryId);
            return {
                id: a.id,
                score: a.score,
                max_score: a.maxScore,
                accuracy: a.accuracy,
                completed_at: a.completedAt,
                category_name: cat ? cat.name : 'Unknown',
                category_area: cat ? cat.area : 'Unknown',
                category_slug: cat ? cat.slug : 'unknown'
            };
        });
    },

    // Leaderboards compiler
    getLeaderboard: function(filter, categorySlug) {
        const attempts = this.getAttempts();
        const users = this.getUsers();
        const categories = this.getCategories();

        let filtered = [...attempts];
        const now = new Date();

        // 1. Time filter
        if (filter === 'daily') {
            const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
            filtered = filtered.filter(a => new Date(a.completedAt) >= oneDayAgo);
        } else if (filter === 'weekly') {
            const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            filtered = filtered.filter(a => new Date(a.completedAt) >= oneWeekAgo);
        } else if (filter === 'monthly') {
            const oneMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
            filtered = filtered.filter(a => new Date(a.completedAt) >= oneMonthAgo);
        }

        // 2. Category Filter
        if (categorySlug) {
            const cat = categories.find(c => c.slug === categorySlug);
            if (cat) {
                filtered = filtered.filter(a => a.categoryId === cat.id);
            } else {
                return [];
            }
        }

        // Group by user and category to compile high scores per user per category
        const groups = {};
        filtered.forEach(a => {
            const key = `${a.userId}_${a.categoryId}`;
            if (!groups[key] || groups[key].score < a.score) {
                groups[key] = a;
            }
        });

        const highScores = Object.values(groups);
        
        // Sort: score desc, date asc
        highScores.sort((a, b) => {
            if (b.score !== a.score) return b.score - a.score;
            return new Date(a.completedAt) - new Date(b.completedAt);
        });

        // Top 20 rankings map
        return highScores.slice(0, 20).map(a => {
            const u = users.find(user => user.id === a.userId);
            const cat = categories.find(c => c.id === a.categoryId);
            return {
                username: u ? u.username : 'Deleted User',
                category_name: cat ? cat.name : 'Unknown',
                category_area: cat ? cat.area : 'Unknown',
                score: a.score,
                accuracy: a.accuracy,
                completed_at: a.completedAt
            };
        });
    },

    // User analytics aggregates
    getUserAnalytics: function(userId) {
        const attempts = this.getAttempts().filter(a => a.userId === userId);
        const categories = this.getCategories();

        const totalAttempts = attempts.length;
        
        let avgScore = 0;
        let accuracy = 0;
        
        if (totalAttempts > 0) {
            const totalScore = attempts.reduce((sum, a) => sum + a.score, 0);
            const totalMaxScore = attempts.reduce((sum, a) => sum + a.maxScore, 0);
            avgScore = Math.round((totalScore / totalAttempts) * 10) / 10;
            accuracy = totalMaxScore > 0 ? Math.round((totalScore / totalMaxScore) * 100) : 0;
        }

        // Category-wise totals to compute strong and weak topics
        const catStats = {};
        attempts.forEach(a => {
            if (!catStats[a.categoryId]) {
                catStats[a.categoryId] = { score: 0, maxScore: 0 };
            }
            catStats[a.categoryId].score += a.score;
            catStats[a.categoryId].maxScore += a.maxScore;
        });

        const topics = [];
        for (const catId in catStats) {
            const cat = categories.find(c => c.id === parseInt(catId));
            if (cat) {
                const acc = Math.round((catStats[catId].score / catStats[catId].maxScore) * 100);
                topics.push({ name: cat.name, accuracy: acc });
            }
        }

        // Sort descending by accuracy
        topics.sort((a, b) => b.accuracy - a.accuracy);

        const strongTopics = topics.filter(t => t.accuracy >= 75).map(t => `${t.name} (${t.accuracy}%)`);
        const weakTopics = topics.filter(t => t.accuracy < 60).map(t => `${t.name} (${t.accuracy}%)`);

        // Defaults if list is empty
        if (strongTopics.length === 0 && topics.length > 0) {
            strongTopics.push(`${topics[0].name} (${topics[0].accuracy}%)`);
        }
        if (weakTopics.length === 0 && topics.length > 1) {
            const worst = topics[topics.length - 1];
            weakTopics.push(`${worst.name} (${worst.accuracy}%)`);
        }

        // Last 10 attempts progress data
        const progressAttempts = [...attempts].sort((a, b) => new Date(a.completedAt) - new Date(b.completedAt)).slice(-10);
        const progressData = progressAttempts.map(a => {
            const cat = categories.find(c => c.id === a.categoryId);
            return {
                score: a.score,
                maxScore: a.maxScore,
                category: cat ? cat.name : 'Unknown',
                date: new Date(a.completedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
            };
        });

        return {
            totalAttempts,
            avgScore,
            accuracy,
            strongTopics: strongTopics.length > 0 ? strongTopics : ['None yet. Keep playing!'],
            weakTopics: weakTopics.length > 0 ? weakTopics : ['None yet. Great job!'],
            progress: progressData
        };
    },

    // Admin Dashboard Global Statistics
    getAdminStats: function() {
        const users = this.getUsers().filter(u => !u.isAdmin);
        const questions = this.getQuestions();
        const attempts = this.getAttempts();
        const categories = this.getCategories();

        const totalUsers = users.length;
        const totalQuestions = questions.length;
        const totalAttempts = attempts.length;
        
        let avgScore = 0;
        if (totalAttempts > 0) {
            avgScore = Math.round((attempts.reduce((sum, a) => sum + a.score, 0) / totalAttempts) * 10) / 10;
        }

        // Category attempts distribution
        const distribution = categories.map(cat => {
            const count = attempts.filter(a => a.categoryId === cat.id).length;
            return { name: cat.name, count };
        });

        return {
            totalUsers,
            totalQuestions,
            totalAttempts,
            avgScore,
            categoryDistribution: distribution
        };
    },

    // Admin Questions CRUD helper
    getAdminQuestions: function(search, categoryId, limit, offset) {
        const questions = this.getQuestions();
        const categories = this.getCategories();

        let filtered = [...questions];

        if (categoryId) {
            const catId = parseInt(categoryId);
            filtered = filtered.filter(q => q.category_id === catId);
        }

        if (search) {
            const qClean = search.toLowerCase();
            filtered = filtered.filter(q => 
                (q.question_text || q.questionText || '').toLowerCase().includes(qClean) || 
                (q.explanation || '').toLowerCase().includes(qClean)
            );
        }

        const total = filtered.length;
        
        // Paginate slice
        const paginated = filtered.slice(offset, offset + limit);

        const questionsResult = paginated.map(q => {
            const cat = categories.find(c => c.id === q.category_id);
            return {
                id: q.id,
                categoryId: q.category_id,
                categoryName: cat ? cat.name : 'Unknown',
                categoryArea: cat ? cat.area : 'Unknown',
                question: q.question_text || q.questionText,
                options: [q.option_a || q.optionA, q.option_b || q.optionB, q.option_c || q.optionC, q.option_d || q.optionD],
                correct: q.correct_option !== undefined ? q.correct_option : q.correctOption,
                difficulty: q.difficulty,
                explanation: q.explanation
            };
        });

        return { questions: questionsResult, total };
    },

    saveQuestion: function(editId, categoryId, difficulty, questionText, optionA, optionB, optionC, optionD, correctOption, explanation) {
        const questions = this.getQuestions();

        if (editId) {
            // Update mode
            const idx = questions.findIndex(q => q.id === parseInt(editId));
            if (idx === -1) throw new Error('Question not found.');

            questions[idx] = {
                ...questions[idx],
                category_id: parseInt(categoryId),
                difficulty,
                question_text: questionText,
                option_a: optionA,
                option_b: optionB,
                option_c: optionC,
                option_d: optionD,
                correct_option: parseInt(correctOption),
                explanation
            };
        } else {
            // Insert mode
            const newId = questions.length > 0 ? Math.max(...questions.map(q => q.id)) + 1 : 1;
            const newQuestion = {
                id: newId,
                category_id: parseInt(categoryId),
                difficulty,
                question_text: questionText,
                option_a: optionA,
                option_b: optionB,
                option_c: optionC,
                option_d: optionD,
                correct_option: parseInt(correctOption),
                explanation,
                created_at: new Date().toISOString()
            };
            questions.push(newQuestion);
        }

        localStorage.setItem('quiznova_questions', JSON.stringify(questions));
        return { message: editId ? 'Question updated successfully!' : 'Question created successfully!' };
    },

    deleteQuestion: function(id) {
        const questions = this.getQuestions();
        const index = questions.findIndex(q => q.id === parseInt(id));
        if (index === -1) {
            throw new Error('Question not found.');
        }

        questions.splice(index, 1);
        localStorage.setItem('quiznova_questions', JSON.stringify(questions));
        return { message: 'Question deleted successfully!' };
    },

    // Admin Users log list
    getAdminUsers: function() {
        const users = this.getUsers();
        const attempts = this.getAttempts();

        return users.map(u => {
            const userAttempts = attempts.filter(a => a.userId === u.id);
            const highscore = userAttempts.length > 0 ? Math.max(...userAttempts.map(a => a.score)) : null;
            return {
                id: u.id,
                username: u.username,
                email: u.email,
                is_admin: !!u.isAdmin,
                created_at: u.createdAt || new Date().toISOString(),
                total_attempts: userAttempts.length,
                high_score: highscore
            };
        });
    },

    // Admin attempts log list
    getAdminAttempts: function() {
        const attempts = this.getAttempts();
        const users = this.getUsers();
        const categories = this.getCategories();

        // Sort descending completedAt
        const sorted = [...attempts].sort((a, b) => new Date(b.completedAt) - new Date(a.completedAt));

        return sorted.map(a => {
            const u = users.find(user => user.id === a.userId);
            const cat = categories.find(c => c.id === a.categoryId);
            return {
                id: a.id,
                username: u ? u.username : 'Deleted User',
                email: u ? u.email : '-',
                category_name: cat ? cat.name : 'Unknown',
                category_area: cat ? cat.area : 'Unknown',
                score: a.score,
                max_score: a.maxScore,
                accuracy: a.accuracy,
                completed_at: a.completedAt
            };
        });
    }
};

// Initialize database seeder on script load
dbService.init();

// ================= STATE VARIABLES =================
let currentUser = null;
let categoriesList = [];

// Active Quiz State
let quizQuestions = [];
let quizAnswers = []; // stores index of chosen options, or null if skipped
let quizBookmarks = []; // boolean array tracking bookmark state per question
let currentQuestionIndex = 0;
let quizTimerId = null;
let questionTimerId = null;
let qTimeLeft = 20;
let quizTimeLeft = 300; // 5 minutes overall
let quizStartTime = null;
let totalTimeElapsed = 0;
let soundEnabled = true;

// Chart references to prevent canvas reuse errors
let progressChartInstance = null;
let adminChartInstance = null;

// Admin Panel State
let adminQuestions = [];
let adminQuestionsTotal = 0;
let adminQuestionsLimit = 10;
let adminQuestionsOffset = 0;
let adminQuestionsSearch = '';
let adminQuestionsCategory = '';

// Web Audio API Setup
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function initAudio() {
    if (!audioCtx) {
        audioCtx = new AudioContext();
    }
}

function playSound(type) {
    if (!soundEnabled || !audioCtx) return;
    try {
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        if (type === 'correct') {
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
            oscillator.frequency.exponentialRampToValueAtTime(1046.50, audioCtx.currentTime + 0.1); // C6
            gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
            oscillator.start(audioCtx.currentTime);
            oscillator.stop(audioCtx.currentTime + 0.3);
        } else if (type === 'wrong') {
            oscillator.type = 'sawtooth';
            oscillator.frequency.setValueAtTime(220, audioCtx.currentTime); // A3
            oscillator.frequency.exponentialRampToValueAtTime(110, audioCtx.currentTime + 0.2); // A2
            gainNode.gain.setValueAtTime(0.3, audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
            oscillator.start(audioCtx.currentTime);
            oscillator.stop(audioCtx.currentTime + 0.3);
        }
    } catch (e) {
        console.error('Audio playback failed:', e);
    }
}

// Toast notification helper
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.className = `toast show ${type}`;
    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-circle-check' : type === 'error' ? 'fa-triangle-exclamation' : 'fa-circle-info'}"></i>
        <span>${message}</span>
    `;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// ================= SESSION MANAGEMENT =================
function loadSession() {
    const userJson = localStorage.getItem('quiznova_current_user');
    
    if (userJson) {
        currentUser = JSON.parse(userJson);
        document.getElementById('nav-username').textContent = currentUser.username;
        document.getElementById('user-display-name').textContent = currentUser.username;
        document.getElementById('main-nav').classList.remove('hidden');
        
        if (currentUser.isAdmin) {
            document.getElementById('nav-admin').classList.remove('hidden');
        } else {
            document.getElementById('nav-admin').classList.add('hidden');
        }
        
        showView('dashboard-view');
        loadCategories();
    } else {
        showView('auth-view');
    }
}

function saveSession(user) {
    localStorage.setItem('quiznova_current_user', JSON.stringify(user));
    currentUser = user;
    
    document.getElementById('nav-username').textContent = user.username;
    document.getElementById('user-display-name').textContent = user.username;
    document.getElementById('main-nav').classList.remove('hidden');
    
    if (user.isAdmin) {
        document.getElementById('nav-admin').classList.remove('hidden');
    } else {
        document.getElementById('nav-admin').classList.add('hidden');
    }
}

function clearSession() {
    localStorage.removeItem('quiznova_current_user');
    currentUser = null;
    document.getElementById('main-nav').classList.add('hidden');
    showView('auth-view');
    showToast('Logged out successfully.', 'success');
}

// ================= VIEW NAVIGATION =================
function showView(viewId) {
    // Clean timers if leaving active quiz view
    if (viewId !== 'quiz-view') {
        clearInterval(quizTimerId);
        clearInterval(questionTimerId);
    }

    const views = document.querySelectorAll('.view');
    views.forEach(view => {
        view.classList.add('hidden');
        view.classList.remove('active-view');
    });

    const targetView = document.getElementById(viewId);
    if (targetView) {
        targetView.classList.remove('hidden');
        setTimeout(() => {
            targetView.classList.add('active-view');
        }, 50);
    }

    // Set navigation link status
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('data-view') === viewId) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Specific loaders on navigation
    if (viewId === 'dashboard-view') {
        loadCategories();
    } else if (viewId === 'leaderboard-view') {
        loadLeaderboard();
    } else if (viewId === 'analytics-view') {
        loadUserAnalytics();
    } else if (viewId === 'bookmarks-view') {
        loadBookmarks();
    } else if (viewId === 'admin-view') {
        loadAdminDashboard();
    }
}

// ================= AUTH FORM SUBMISSIONS =================

// Login
document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    initAudio();
    const loginIdentifier = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    try {
        const response = await dbService.login(loginIdentifier, password);
        saveSession(response.user);
        showToast(response.message, 'success');
        showView('dashboard-view');
        document.getElementById('login-form').reset();
    } catch (err) {
        showToast(err.message, 'error');
    }
});

// Register
document.getElementById('register-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    initAudio();
    const username = document.getElementById('reg-username').value;
    const email = document.getElementById('reg-email').value;
    const password = document.getElementById('reg-password').value;
    const securityQuestion = document.getElementById('reg-question').value;
    const securityAnswer = document.getElementById('reg-answer').value;

    if (password.length < 6) {
        showToast('Password must be at least 6 characters long.', 'error');
        return;
    }

    try {
        const response = await dbService.register(
            username, email, password, securityQuestion, securityAnswer
        );
        showToast(response.message, 'success');
        
        // Redirect back to login card
        document.getElementById('register-card').classList.add('hidden');
        document.getElementById('login-card').classList.remove('hidden');
        document.getElementById('register-form').reset();
    } catch (err) {
        showToast(err.message, 'error');
    }
});

// Forgot Password Step 1: Find Account
document.getElementById('forgot-step-1-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const loginIdentifier = document.getElementById('forgot-identifier').value;

    try {
        const response = dbService.getSecurityQuestion(loginIdentifier);
        
        // Show Step 2
        document.getElementById('forgot-question-text').textContent = `Security Question: ${response.securityQuestion}`;
        document.getElementById('forgot-step-1-form').classList.add('hidden');
        document.getElementById('forgot-step-2-form').classList.remove('hidden');
    } catch (err) {
        showToast(err.message, 'error');
    }
});

// Forgot Password Step 2: Answer & Reset
document.getElementById('forgot-step-2-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const loginIdentifier = document.getElementById('forgot-identifier').value;
    const securityAnswer = document.getElementById('forgot-answer').value;
    const newPassword = document.getElementById('forgot-new-password').value;

    if (newPassword.length < 6) {
        showToast('New password must be at least 6 characters long.', 'error');
        return;
    }

    try {
        const response = await dbService.resetPassword(
            loginIdentifier, securityAnswer, newPassword
        );
        
        showToast(response.message, 'success');
        
        // Reset recovery view back to normal
        document.getElementById('forgot-card').classList.add('hidden');
        document.getElementById('login-card').classList.remove('hidden');
        document.getElementById('forgot-step-2-form').classList.add('hidden');
        document.getElementById('forgot-step-1-form').classList.remove('hidden');
        document.getElementById('forgot-step-1-form').reset();
        document.getElementById('forgot-step-2-form').reset();
    } catch (err) {
        showToast(err.message, 'error');
    }
});

// Navigation links inside auth screen
document.getElementById('go-to-register').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('login-card').classList.add('hidden');
    document.getElementById('register-card').classList.remove('hidden');
});
document.getElementById('go-to-login').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('register-card').classList.add('hidden');
    document.getElementById('login-card').classList.remove('hidden');
});
document.getElementById('go-to-forgot').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('login-card').classList.add('hidden');
    document.getElementById('forgot-card').classList.remove('hidden');
});
document.getElementById('forgot-back-to-login').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('forgot-card').classList.add('hidden');
    document.getElementById('login-card').classList.remove('hidden');
    document.getElementById('forgot-step-2-form').classList.add('hidden');
    document.getElementById('forgot-step-1-form').classList.remove('hidden');
    document.getElementById('forgot-step-1-form').reset();
    document.getElementById('forgot-step-2-form').reset();
});

// Logout Button
document.getElementById('logout-btn').addEventListener('click', clearSession);

// ================= CATEGORIES LOADER =================
function loadCategories() {
    try {
        const data = dbService.getCategories();
        categoriesList = data;
        
        // Group and render categories
        renderCategoryGroup(data, 'Programming', 'grid-programming');
        renderCategoryGroup(data, 'Computer Science', 'grid-cs');
        renderCategoryGroup(data, 'Aptitude', 'grid-aptitude');
        renderCategoryGroup(data, 'AI & Machine Learning', 'grid-aiml');
        
        // Also populate Leaderboard Category Filter and Admin forms
        populateCategorySelectors(data);
    } catch (err) {
        console.error('Failed to load categories:', err);
    }
}

function renderCategoryGroup(list, areaName, gridId) {
    const grid = document.getElementById(gridId);
    if (!grid) return;

    const filtered = list.filter(item => item.area === areaName);
    grid.innerHTML = '';
    
    if (filtered.length === 0) {
        grid.innerHTML = '<p class="text-muted">No topics seeded in this area.</p>';
        return;
    }

    filtered.forEach(cat => {
        const card = document.createElement('div');
        card.className = 'category-card';
        // Format icon-specific class to match layout: replace spaces/symbols
        const classSafeArea = cat.area.replace(/\s+/g, '_').replace(/&/g, '');
        
        let iconName = 'fa-code';
        if (cat.slug === 'html') iconName = 'fab fa-html5';
        else if (cat.slug === 'css') iconName = 'fab fa-css3-alt';
        else if (cat.slug === 'javascript') iconName = 'fab fa-js';
        else if (cat.slug === 'python') iconName = 'fab fa-python';
        else if (cat.slug === 'java') iconName = 'fab fa-java';
        else if (cat.slug === 'cpp') iconName = 'fas fa-laptop-code';
        else if (cat.slug === 'data-structures') iconName = 'fa-sitemap';
        else if (cat.slug === 'algorithms') iconName = 'fa-project-diagram';
        else if (cat.slug === 'operating-systems') iconName = 'fa-microchip';
        else if (cat.slug === 'dbms') iconName = 'fa-database';
        else if (cat.slug === 'computer-networks') iconName = 'fa-network-wired';
        else if (cat.slug === 'quantitative-aptitude') iconName = 'fa-calculator';
        else if (cat.slug === 'logical-reasoning') iconName = 'fa-lightbulb';
        else if (cat.slug === 'verbal-ability') iconName = 'fa-language';
        else if (cat.slug === 'machine-learning') iconName = 'fa-brain';
        else if (cat.slug === 'deep-learning') iconName = 'fa-circle-nodes';
        else if (cat.slug === 'nlp') iconName = 'fa-comments';
        else if (cat.slug === 'generative-ai') iconName = 'fa-magic';

        card.innerHTML = `
            <div class="icon-wrapper ${classSafeArea}"><i class="${iconName}"></i></div>
            <span>${cat.name}</span>
            <span class="meta">${cat.area}</span>
        `;
        
        card.addEventListener('click', () => {
            openQuizConfiguration(cat, iconName, classSafeArea);
        });
        grid.appendChild(card);
    });
}

function populateCategorySelectors(list) {
    const leaderboardSelect = document.getElementById('leaderboard-category-filter');
    const adminFilterSelect = document.getElementById('admin-category-filter');
    const adminFormSelect = document.getElementById('q-category');
    
    // Save current selection values
    const lbVal = leaderboardSelect.value;
    const adminFVal = adminFilterSelect.value;
    const adminFormVal = adminFormSelect.value;
    
    // Reset contents
    leaderboardSelect.innerHTML = '<option value="">All Categories</option>';
    adminFilterSelect.innerHTML = '<option value="">All Categories</option>';
    adminFormSelect.innerHTML = '<option value="" disabled selected>Select a Category</option>';

    list.forEach(cat => {
        const optionHtml = `<option value="${cat.slug}">${cat.name} (${cat.area})</option>`;
        leaderboardSelect.innerHTML += optionHtml;
        adminFilterSelect.innerHTML += optionHtml;
        
        adminFormSelect.innerHTML += `<option value="${cat.id}">${cat.name}</option>`;
    });

    // Reapply selections
    leaderboardSelect.value = lbVal;
    adminFilterSelect.value = adminFVal;
    adminFormSelect.value = adminFormVal;
}

// ================= QUIZ CONFIGURATION / LAUNCH =================
let selectedConfigCategory = null;

function openQuizConfiguration(category, iconClass, areaClass) {
    selectedConfigCategory = category;
    
    const configIcon = document.getElementById('config-icon');
    configIcon.className = `icon-wrapper ${areaClass} mb-3`;
    configIcon.innerHTML = `<i class="${iconClass}"></i>`;
    
    document.getElementById('config-category-title').textContent = `${category.name} Quiz`;
    document.getElementById('config-category-desc').textContent = `Test your expertise in ${category.name} (${category.area}). Select your challenge level and questions limit.`;
    
    showView('config-view');
}

document.getElementById('config-cancel-btn').addEventListener('click', () => {
    showView('dashboard-view');
});

document.getElementById('quiz-config-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    initAudio();
    
    if (!selectedConfigCategory) return;
    
    const difficultyRadio = document.querySelector('input[name="difficulty"]:checked');
    const limitRadio = document.querySelector('input[name="limit"]:checked');
    
    const difficulty = difficultyRadio ? difficultyRadio.value : 'Any';
    const limit = limitRadio ? parseInt(limitRadio.value) : 10;
    
    try {
        const data = dbService.getRandomQuestions(selectedConfigCategory.slug, limit, difficulty, currentUser.id);
        
        if (data.length === 0) {
            showToast('No questions found matching this filter in database.', 'info');
            return;
        }
        
        // Start Game State
        quizQuestions = data;
        quizAnswers = new Array(data.length).fill(null);
        quizBookmarks = data.map(q => q.isBookmarked);
        currentQuestionIndex = 0;
        
        // Configure badges & displays
        document.getElementById('current-category-name').textContent = selectedConfigCategory.name;
        
        const diffBadge = document.getElementById('current-difficulty-badge');
        diffBadge.textContent = difficulty === 'Any' ? 'MIXED' : difficulty;
        diffBadge.className = `difficulty-badge ${difficulty === 'Any' ? 'Medium' : difficulty}`;
        
        quizStartTime = Date.now();
        quizTimeLeft = 300; // 5 min default
        
        showView('quiz-view');
        loadQuizQuestion();
        startQuizTimer();
    } catch (err) {
        showToast(err.message, 'error');
    }
});

// ================= ACTIVE PLAY GAMEPLAY LOGIC =================

function loadQuizQuestion() {
    clearInterval(questionTimerId);
    
    const q = quizQuestions[currentQuestionIndex];
    
    // Renders question stats
    document.getElementById('question-count').textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
    
    // Update progress bar
    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    document.getElementById('progress-bar').style.width = `${progressPercent}%`;

    // Render Question Text
    document.getElementById('question-text').textContent = q.question;
    
    // Render Bookmark Button
    const bookmarkBtn = document.getElementById('bookmark-btn');
    if (quizBookmarks[currentQuestionIndex]) {
        bookmarkBtn.className = 'btn-bookmark active';
        bookmarkBtn.innerHTML = '<i class="fas fa-star text-warning"></i>';
    } else {
        bookmarkBtn.className = 'btn-bookmark';
        bookmarkBtn.innerHTML = '<i class="far fa-star"></i>';
    }

    // Render Options List
    const optionsContainer = document.getElementById('options-container');
    optionsContainer.innerHTML = '';
    
    const selectedAnswer = quizAnswers[currentQuestionIndex];
    const isAnswered = selectedAnswer !== null;

    q.options.forEach((opt, idx) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        optionDiv.innerHTML = `
            <span>${escapeHtml(opt)}</span>
            <i class="fas fa-check text-success"></i>
            <i class="fas fa-times text-danger"></i>
        `;
        
        // Highlight states if already answered
        if (isAnswered) {
            optionDiv.classList.add('disabled');
            if (idx === q.correct) {
                optionDiv.classList.add('correct');
            } else if (idx === selectedAnswer) {
                optionDiv.classList.add('wrong');
            }
        } else {
            optionDiv.addEventListener('click', () => handleOptionSelection(idx, optionDiv));
        }
        
        optionsContainer.appendChild(optionDiv);
    });

    // Control navigation display
    document.getElementById('prev-btn').disabled = currentQuestionIndex === 0;
    
    const isLast = currentQuestionIndex === quizQuestions.length - 1;
    const nextBtn = document.getElementById('next-btn');
    const reviewBtn = document.getElementById('review-submit-btn');

    if (isLast) {
        nextBtn.classList.add('hidden');
        reviewBtn.classList.remove('hidden');
    } else {
        nextBtn.classList.remove('hidden');
        reviewBtn.classList.add('hidden');
    }

    // Handle timer & explanations
    if (isAnswered) {
        document.getElementById('explanation-text').textContent = q.explanation;
        document.getElementById('explanation-box').classList.remove('hidden');
        document.getElementById('q-timer-badge').style.opacity = '0.5';
    } else {
        document.getElementById('explanation-box').classList.add('hidden');
        document.getElementById('q-timer-badge').style.opacity = '1';
        startQuestionTimer();
    }
}

// Question level 20s countdown
function startQuestionTimer() {
    qTimeLeft = 20;
    document.getElementById('time-left').textContent = qTimeLeft;
    
    questionTimerId = setInterval(() => {
        qTimeLeft--;
        document.getElementById('time-left').textContent = qTimeLeft;
        
        if (qTimeLeft <= 0) {
            clearInterval(questionTimerId);
            handleQuestionTimeout();
        }
    }, 1000);
}

// Global 5m countdown
function startQuizTimer() {
    clearInterval(quizTimerId);
    
    quizTimerId = setInterval(() => {
        quizTimeLeft--;
        
        const mins = Math.floor(quizTimeLeft / 60);
        const secs = quizTimeLeft % 60;
        document.getElementById('quiz-time-left').textContent = 
            `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
            
        if (quizTimeLeft <= 0) {
            clearInterval(quizTimerId);
            showToast('Time is up! Submitting your quiz now.', 'info');
            finalizeQuizSubmission();
        }
    }, 1000);
}

function handleOptionSelection(selectedIndex, optionElement) {
    clearInterval(questionTimerId);
    const q = quizQuestions[currentQuestionIndex];
    quizAnswers[currentQuestionIndex] = selectedIndex;

    const optionsList = document.getElementById('options-container').children;
    
    if (selectedIndex === q.correct) {
        optionElement.classList.add('correct');
        playSound('correct');
    } else {
        optionElement.classList.add('wrong');
        optionsList[q.correct].classList.add('correct');
        playSound('wrong');
    }

    // Disable options
    Array.from(optionsList).forEach(opt => opt.classList.add('disabled'));

    // Show Explanation
    document.getElementById('explanation-text').textContent = q.explanation;
    document.getElementById('explanation-box').classList.remove('hidden');
    document.getElementById('q-timer-badge').style.opacity = '0.5';
}

function handleQuestionTimeout() {
    // If not answered, mark as timed out (we save -1 to indicate incorrect by timeout)
    quizAnswers[currentQuestionIndex] = -1;
    
    const q = quizQuestions[currentQuestionIndex];
    const optionsList = document.getElementById('options-container').children;
    
    // Highlight correct option in green
    optionsList[q.correct].classList.add('correct');
    playSound('wrong');
    
    // Disable options
    Array.from(optionsList).forEach(opt => opt.classList.add('disabled'));
    
    // Show Explanation
    document.getElementById('explanation-text').textContent = q.explanation;
    document.getElementById('explanation-box').classList.remove('hidden');
    document.getElementById('q-timer-badge').style.opacity = '0.5';
}

// Navigation Controls
document.getElementById('prev-btn').addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuizQuestion();
    }
});

document.getElementById('next-btn').addEventListener('click', () => {
    // Check if answered. If not, we count it as skipped (null)
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuizQuestion();
    }
});

document.getElementById('skip-btn').addEventListener('click', () => {
    clearInterval(questionTimerId);
    // If not answered already, mark as null (skipped)
    if (quizAnswers[currentQuestionIndex] === null) {
        quizAnswers[currentQuestionIndex] = null; 
    }
    
    if (currentQuestionIndex < quizQuestions.length - 1) {
        currentQuestionIndex++;
        loadQuizQuestion();
    } else {
        openReviewModal();
    }
});

// Bookmark Toggle Action
document.getElementById('bookmark-btn').addEventListener('click', async () => {
    const q = quizQuestions[currentQuestionIndex];
    try {
        const response = dbService.toggleBookmark(currentUser.id, q.id);
        quizBookmarks[currentQuestionIndex] = response.bookmarked;
        
        // Update styling instantly
        const btn = document.getElementById('bookmark-btn');
        if (response.bookmarked) {
            btn.className = 'btn-bookmark active';
            btn.innerHTML = '<i class="fas fa-star text-warning"></i>';
        } else {
            btn.className = 'btn-bookmark';
            btn.innerHTML = '<i class="far fa-star"></i>';
        }
        showToast(response.message, 'success');
    } catch (err) {
        console.error(err);
    }
});

// ================= REVIEW MODAL AND FINALIZE SUBMISSION =================

// Review & Submit button triggers overview
document.getElementById('review-submit-btn').addEventListener('click', openReviewModal);
document.getElementById('close-review-modal-btn').addEventListener('click', closeReviewModal);
document.getElementById('back-to-quiz-btn').addEventListener('click', closeReviewModal);
document.getElementById('finalize-submit-btn').addEventListener('click', () => {
    closeReviewModal();
    finalizeQuizSubmission();
});

function openReviewModal() {
    const grid = document.getElementById('review-status-grid');
    grid.innerHTML = '';
    
    quizQuestions.forEach((q, idx) => {
        const item = document.createElement('div');
        
        let statusClass = '';
        let statusLabel = `${idx + 1}`;
        
        const ans = quizAnswers[idx];
        const isBookmarked = quizBookmarks[idx];

        if (ans !== null && ans !== -1) {
            statusClass = 'answered';
        } else {
            statusClass = 'skipped';
        }

        if (isBookmarked) {
            statusClass += ' bookmarked';
        }

        item.className = `status-grid-item ${statusClass}`;
        item.textContent = statusLabel;
        
        // Bookmark decorator icon
        if (isBookmarked) {
            item.innerHTML = `${idx + 1} <i class="fas fa-star text-warning" style="font-size: 8px;"></i>`;
        }

        item.addEventListener('click', () => {
            currentQuestionIndex = idx;
            closeReviewModal();
            loadQuizQuestion();
        });
        
        grid.appendChild(item);
    });

    document.getElementById('review-modal').classList.remove('hidden');
}

function closeReviewModal() {
    document.getElementById('review-modal').classList.add('hidden');
}

// Final submission payload sending to local database
async function finalizeQuizSubmission() {
    clearInterval(quizTimerId);
    clearInterval(questionTimerId);

    totalTimeElapsed = Math.round((Date.now() - quizStartTime) / 1000);

    // Calculate score metric
    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;

    quizQuestions.forEach((q, idx) => {
        const ans = quizAnswers[idx];
        if (ans === q.correct) {
            correctCount++;
        } else if (ans === null) {
            skippedCount++;
        } else {
            wrongCount++;
        }
    });

    const totalQuestions = quizQuestions.length;
    const finalScore = correctCount * 10; // 10 points per correct answer
    const maxScore = totalQuestions * 10;
    const accuracy = maxScore > 0 ? Math.round((finalScore / maxScore) * 100) : 0;

    try {
        const result = dbService.recordAttempt(
            currentUser.id,
            selectedConfigCategory.slug,
            finalScore,
            maxScore,
            accuracy
        );
        
        // Show result displays
        document.getElementById('final-score').textContent = `${finalScore} / ${maxScore}`;
        document.getElementById('stat-correct').textContent = correctCount;
        document.getElementById('stat-wrong').textContent = wrongCount;
        document.getElementById('stat-skipped').textContent = skippedCount;
        document.getElementById('stat-accuracy').textContent = `${accuracy}%`;
        document.getElementById('stat-time').textContent = `${totalTimeElapsed}s`;

        // Radial chart dash animation
        document.getElementById('score-percentage').textContent = `${accuracy}%`;
        const circlePath = document.getElementById('score-circle-path');
        circlePath.setAttribute('stroke-dasharray', `${accuracy}, 100`);

        // Feedback statement
        let perfMsg = 'Keep trying!';
        if (accuracy === 100) perfMsg = 'Perfect! You are a master!';
        else if (accuracy >= 80) perfMsg = 'Outstanding Performance!';
        else if (accuracy >= 60) perfMsg = 'Good effort! Learn more!';
        document.getElementById('performance-message').textContent = perfMsg;

        // Populate details answers review list
        buildReviewList();

        showView('result-view');
        showToast(result.message, 'success');
    } catch (err) {
        showToast(err.message, 'error');
    }
}

// Details list of answers review after quiz
function buildReviewList() {
    const container = document.getElementById('review-items-container');
    container.innerHTML = '';

    quizQuestions.forEach((q, idx) => {
        const item = document.createElement('div');
        const ans = quizAnswers[idx];
        
        let statusClass = 'skipped';
        let statusBadge = '<span class="admin-badge user text-warning">Skipped</span>';
        
        if (ans === q.correct) {
            statusClass = 'correct';
            statusBadge = '<span class="admin-badge admin text-success">Correct</span>';
        } else if (ans !== null) {
            statusClass = 'wrong';
            statusBadge = '<span class="admin-badge admin text-danger">Incorrect</span>';
        }

        item.className = `review-item ${statusClass}`;
        
        const userChoiceText = ans === null ? 'Skipped' : (ans === -1 ? 'Timed Out' : q.options[ans]);
        const correctChoiceText = q.options[q.correct];

        item.innerHTML = `
            <div class="d-flex justify-between align-center mb-2">
                <strong>Question ${idx + 1}:</strong>
                ${statusBadge}
            </div>
            <p class="fw-bold mb-2">${escapeHtml(q.question)}</p>
            <div class="opt-list mb-2">
                <div class="opt-item"><small>Your Choice: <span class="${statusClass === 'correct' ? 'text-success' : 'text-danger'}">${escapeHtml(userChoiceText)}</span></small></div>
                <div class="opt-item"><small>Correct Answer: <span class="text-success">${escapeHtml(correctChoiceText)}</span></small></div>
            </div>
            <div class="exp-box mt-2"><small><strong>Explanation:</strong> ${escapeHtml(q.explanation)}</small></div>
        `;
        container.appendChild(item);
    });

    // Reset visibility toggle
    document.getElementById('review-answers-list').classList.add('hidden');
    document.getElementById('show-review-list-btn').innerHTML = '<i class="fas fa-magnifying-glass"></i> Review Answers';
}

document.getElementById('show-review-list-btn').addEventListener('click', () => {
    const list = document.getElementById('review-answers-list');
    const btn = document.getElementById('show-review-list-btn');
    if (list.classList.contains('hidden')) {
        list.classList.remove('hidden');
        btn.innerHTML = '<i class="fas fa-chevron-up"></i> Hide Review';
        list.scrollIntoView({ behavior: 'smooth' });
    } else {
        list.classList.add('hidden');
        btn.innerHTML = '<i class="fas fa-magnifying-glass"></i> Review Answers';
    }
});

// Result Action Buttons
document.getElementById('restart-btn').addEventListener('click', () => {
    document.getElementById('config-start-btn').click();
});
document.getElementById('home-btn').addEventListener('click', () => {
    showView('dashboard-view');
});

// ================= LEADERBOARD SYSTEM LOGIC =================
function loadLeaderboard() {
    const filterSelect = document.getElementById('leaderboard-time-filter');
    const categorySelect = document.getElementById('leaderboard-category-filter');
    const tableBody = document.getElementById('leaderboard-table-body');
    const emptyMsg = document.getElementById('leaderboard-empty');

    const filterVal = filterSelect.value;
    const catVal = categorySelect.value;

    tableBody.innerHTML = '<tr><td colspan="6" class="text-center">Loading leaderboard data...</td></tr>';
    emptyMsg.classList.add('hidden');

    try {
        const data = dbService.getLeaderboard(filterVal, catVal);
        tableBody.innerHTML = '';
        
        if (data.length === 0) {
            emptyMsg.classList.remove('hidden');
            return;
        }

        data.forEach((row, index) => {
            const tr = document.createElement('tr');
            const dateStr = new Date(row.completed_at).toLocaleDateString(undefined, {
                year: 'numeric', month: 'short', day: 'numeric'
            });
            tr.innerHTML = `
                <td><strong class="lb-rank">#${index + 1}</strong></td>
                <td><i class="fas fa-user-circle text-muted"></i> ${row.username}</td>
                <td>${row.category_name}</td>
                <td><strong>${row.score}</strong></td>
                <td>${row.accuracy}%</td>
                <td><small class="text-muted">${dateStr}</small></td>
            `;
            tableBody.appendChild(tr);
        });
    } catch (err) {
        tableBody.innerHTML = '<tr><td colspan="6" class="text-center text-danger">Failed to load leaderboard.</td></tr>';
    }
}

document.getElementById('leaderboard-time-filter').addEventListener('change', loadLeaderboard);
document.getElementById('leaderboard-category-filter').addEventListener('change', loadLeaderboard);

// ================= BOOKMARKS VIEW LOGIC =================
function loadBookmarks() {
    const container = document.getElementById('bookmarks-list');
    const emptyMsg = document.getElementById('bookmarks-empty');

    container.innerHTML = '<div class="text-center p-4">Loading bookmarked questions...</div>';
    emptyMsg.classList.add('hidden');

    try {
        const data = dbService.getUserBookmarks(currentUser.id);
        container.innerHTML = '';
        
        if (data.length === 0) {
            emptyMsg.classList.remove('hidden');
            return;
        }

        data.forEach(q => {
            const card = document.createElement('div');
            card.className = 'bookmark-card glass-card';
            card.innerHTML = `
                <button class="delete-bookmark-btn" title="Remove Bookmark">
                    <i class="fas fa-trash"></i>
                </button>
                <span class="category-badge mb-2 d-inline-block">${escapeHtml(q.categoryName)} (${escapeHtml(q.difficulty)})</span>
                <h4>${escapeHtml(q.question)}</h4>
                <div class="opt-list">
                    <div class="opt-item ${q.correct === 0 ? 'correct' : ''}">A: ${escapeHtml(q.options[0])}</div>
                    <div class="opt-item ${q.correct === 1 ? 'correct' : ''}">B: ${escapeHtml(q.options[1])}</div>
                    <div class="opt-item ${q.correct === 2 ? 'correct' : ''}">C: ${escapeHtml(q.options[2])}</div>
                    <div class="opt-item ${q.correct === 3 ? 'correct' : ''}">D: ${escapeHtml(q.options[3])}</div>
                </div>
                <div class="explanation-box" style="margin-bottom: 0;">
                    <div class="exp-header"><i class="fas fa-circle-info"></i> Explanation</div>
                    <p style="font-size: 0.85rem;">${escapeHtml(q.explanation)}</p>
                </div>
            `;
            
            // Delete action
            card.querySelector('.delete-bookmark-btn').addEventListener('click', () => {
                try {
                    dbService.toggleBookmark(currentUser.id, q.id);
                    card.remove();
                    showToast('Question removed from bookmarks.', 'success');
                    
                    // Check if empty now
                    if (container.children.length === 0) {
                        emptyMsg.classList.remove('hidden');
                    }
                } catch (e) {}
            });
            
            container.appendChild(card);
        });
    } catch (err) {
        container.innerHTML = '<div class="text-center text-danger p-4">Failed to load bookmarks.</div>';
    }
}

// ================= USER ANALYTICS LOGIC =================
function loadUserAnalytics() {
    try {
        const data = dbService.getUserAnalytics(currentUser.id);
        
        // summary cards
        document.getElementById('stat-total-attempts').textContent = data.totalAttempts;
        document.getElementById('stat-avg-accuracy').textContent = `${data.accuracy}%`;
        document.getElementById('stat-avg-score').textContent = data.avgScore;

        // Topics breakdown
        const strongList = document.getElementById('strong-topics-list');
        const weakList = document.getElementById('weak-topics-list');

        strongList.innerHTML = '';
        weakList.innerHTML = '';

        data.strongTopics.forEach(t => {
            const li = document.createElement('li');
            li.textContent = t;
            strongList.appendChild(li);
        });

        data.weakTopics.forEach(t => {
            const li = document.createElement('li');
            li.textContent = t;
            weakList.appendChild(li);
        });

        // Setup progress line chart
        renderUserProgressChart(data.progress);
    } catch (err) {
        console.error('Failed to load analytics:', err);
    }
}

function renderUserProgressChart(progressArray) {
    const ctx = document.getElementById('progressChart').getContext('2d');
    
    // Destroy previous instance
    if (progressChartInstance) {
        progressChartInstance.destroy();
    }

    if (progressArray.length === 0) {
        return;
    }

    const labels = progressArray.map(p => p.date);
    const scores = progressArray.map(p => Math.round((p.score / p.maxScore) * 100)); // accuracy percentage
    
    progressChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels,
            datasets: [{
                label: 'Quiz Accuracy %',
                data: scores,
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.15)',
                borderWidth: 3,
                fill: true,
                tension: 0.3,
                pointBackgroundColor: '#ec4899',
                pointBorderColor: '#fff',
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    min: 0,
                    max: 100,
                    ticks: {
                        callback: function(value) { return value + '%'; }
                    }
                }
            }
        }
    });
}

// ================= ADMIN DASHBOARD PANELS =================

// Admin tab select listeners
document.querySelectorAll('.admin-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const tabContentId = tab.getAttribute('data-tab');
        document.querySelectorAll('.admin-tab-content').forEach(c => c.classList.add('hidden'));
        document.getElementById(tabContentId).classList.remove('hidden');
        
        // specific loader
        if (tabContentId === 'admin-questions-tab') {
            loadAdminQuestions();
        } else if (tabContentId === 'admin-users-tab') {
            loadAdminUsers();
        } else if (tabContentId === 'admin-attempts-tab') {
            loadAdminAttempts();
        } else if (tabContentId === 'admin-analytics-tab') {
            loadAdminDashboard();
        }
    });
});

function loadAdminDashboard() {
    try {
        const stats = dbService.getAdminStats();
        
        // Bind stat cards
        document.getElementById('admin-stat-users').textContent = stats.totalUsers;
        document.getElementById('admin-stat-questions').textContent = stats.totalQuestions;
        document.getElementById('admin-stat-attempts').textContent = stats.totalAttempts;
        document.getElementById('admin-stat-avg-score').textContent = stats.avgScore;

        // Render bar chart
        renderAdminCategoryChart(stats.categoryDistribution);
    } catch (err) {
        console.error('Failed to load admin dashboard stats:', err);
    }
}

function renderAdminCategoryChart(dist) {
    const ctx = document.getElementById('adminCategoryChart').getContext('2d');
    
    if (adminChartInstance) {
        adminChartInstance.destroy();
    }

    const labels = dist.map(d => d.name);
    const counts = dist.map(d => d.count);

    adminChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels,
            datasets: [{
                label: 'Attempts Count',
                data: counts,
                backgroundColor: 'rgba(236, 72, 153, 0.7)',
                borderColor: '#ec4899',
                borderWidth: 1.5,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: { precision: 0 }
                }
            }
        }
    });
}

// ADMIN QUESTIONS CRUD TAB
function loadAdminQuestions() {
    const tbody = document.getElementById('admin-questions-table-body');
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">Loading questions list...</td></tr>';
    
    try {
        const data = dbService.getAdminQuestions(
            adminQuestionsSearch,
            adminQuestionsCategory ? categoriesList.find(c => c.slug === adminQuestionsCategory).id : null,
            adminQuestionsLimit,
            adminQuestionsOffset
        );

        adminQuestions = data.questions;
        adminQuestionsTotal = data.total;
        
        tbody.innerHTML = '';
        
        if (adminQuestions.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">No questions match the filter or exist in database.</td></tr>';
            document.getElementById('admin-questions-pagination').innerHTML = '';
            return;
        }

        adminQuestions.forEach(q => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td><strong>${q.id}</strong></td>
                <td>
                    <div class="fw-bold">${escapeHtml(q.question)}</div>
                    <div class="text-muted"><small>Explanation: ${escapeHtml(q.explanation)}</small></div>
                </td>
                <td><span class="category-badge">${q.categoryName}</span></td>
                <td><span class="difficulty-badge ${q.difficulty}">${q.difficulty}</span></td>
                <td>
                    <ul style="padding-left: 15px; margin: 0;">
                        <li class="${q.correct === 0 ? 'text-success fw-bold' : ''}">A: ${escapeHtml(q.options[0])}</li>
                        <li class="${q.correct === 1 ? 'text-success fw-bold' : ''}">B: ${escapeHtml(q.options[1])}</li>
                        <li class="${q.correct === 2 ? 'text-success fw-bold' : ''}">C: ${escapeHtml(q.options[2])}</li>
                        <li class="${q.correct === 3 ? 'text-success fw-bold' : ''}">D: ${escapeHtml(q.options[3])}</li>
                    </ul>
                </td>
                <td>
                    <div style="display: flex; gap: 8px;">
                        <button class="btn btn-secondary btn-xs text-primary edit-q-btn" data-id="${q.id}"><i class="fas fa-edit"></i></button>
                        <button class="btn btn-secondary btn-xs text-danger delete-q-btn" data-id="${q.id}"><i class="fas fa-trash"></i></button>
                    </div>
                </td>
            `;
            
            // Edit hook
            tr.querySelector('.edit-q-btn').addEventListener('click', () => openEditQuestionModal(q));
            // Delete hook
            tr.querySelector('.delete-q-btn').addEventListener('click', () => deleteQuestion(q.id));
            
            tbody.appendChild(tr);
        });

        renderAdminQuestionsPagination();
    } catch (err) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-danger">Failed to load questions.</td></tr>';
    }
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function renderAdminQuestionsPagination() {
    const container = document.getElementById('admin-questions-pagination');
    container.innerHTML = '';
    
    const totalPages = Math.ceil(adminQuestionsTotal / adminQuestionsLimit);
    const currentPage = Math.floor(adminQuestionsOffset / adminQuestionsLimit) + 1;

    if (totalPages <= 1) return;

    // Previous Button
    const prevBtn = document.createElement('button');
    prevBtn.className = 'page-btn';
    prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
    prevBtn.disabled = currentPage === 1;
    prevBtn.addEventListener('click', () => {
        adminQuestionsOffset -= adminQuestionsLimit;
        loadAdminQuestions();
    });
    container.appendChild(prevBtn);

    // Number Buttons
    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
        btn.textContent = i;
        btn.addEventListener('click', () => {
            adminQuestionsOffset = (i - 1) * adminQuestionsLimit;
            loadAdminQuestions();
        });
        container.appendChild(btn);
    }

    // Next Button
    const nextBtn = document.createElement('button');
    nextBtn.className = 'page-btn';
    nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.addEventListener('click', () => {
        adminQuestionsOffset += adminQuestionsLimit;
        loadAdminQuestions();
    });
    container.appendChild(nextBtn);
}

// Question search & filters
document.getElementById('admin-search-input').addEventListener('input', (e) => {
    adminQuestionsSearch = e.target.value.trim();
    adminQuestionsOffset = 0;
    loadAdminQuestions();
});
document.getElementById('admin-category-filter').addEventListener('change', (e) => {
    adminQuestionsCategory = e.target.value;
    adminQuestionsOffset = 0;
    loadAdminQuestions();
});

// Admin Add & Edit Modals Trigger
const questionModal = document.getElementById('question-modal');
document.getElementById('admin-add-question-btn').addEventListener('click', () => {
    document.getElementById('question-modal-title').textContent = 'Add New Quiz Question';
    document.getElementById('question-form').reset();
    document.getElementById('edit-question-id').value = '';
    questionModal.classList.remove('hidden');
});
document.getElementById('close-question-modal-btn').addEventListener('click', closeQuestionModal);
document.getElementById('cancel-question-btn').addEventListener('click', closeQuestionModal);

function closeQuestionModal() {
    questionModal.classList.add('hidden');
}

function openEditQuestionModal(q) {
    document.getElementById('question-modal-title').textContent = `Edit Question #${q.id}`;
    document.getElementById('edit-question-id').value = q.id;
    document.getElementById('q-category').value = q.categoryId;
    document.getElementById('q-difficulty').value = q.difficulty;
    document.getElementById('q-text').value = q.question;
    document.getElementById('q-opt-a').value = q.options[0];
    document.getElementById('q-opt-b').value = q.options[1];
    document.getElementById('q-opt-c').value = q.options[2];
    document.getElementById('q-opt-d').value = q.options[3];
    document.getElementById('q-correct').value = q.correct;
    document.getElementById('q-explanation').value = q.explanation;
    
    questionModal.classList.remove('hidden');
}

// Admin Form Submission (Save/Update Question)
document.getElementById('question-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const editId = document.getElementById('edit-question-id').value;
    
    const categoryId = parseInt(document.getElementById('q-category').value);
    const difficulty = document.getElementById('q-difficulty').value;
    const questionText = document.getElementById('q-text').value;
    const optionA = document.getElementById('q-opt-a').value;
    const optionB = document.getElementById('q-opt-b').value;
    const optionC = document.getElementById('q-opt-c').value;
    const optionD = document.getElementById('q-opt-d').value;
    const correctOption = parseInt(document.getElementById('q-correct').value);
    const explanation = document.getElementById('q-explanation').value;

    try {
        const response = dbService.saveQuestion(
            editId, categoryId, difficulty, questionText, optionA, optionB, optionC, optionD, correctOption, explanation
        );
        showToast(response.message, 'success');
        closeQuestionModal();
        loadAdminQuestions();
    } catch (err) {
        showToast(err.message, 'error');
    }
});

// Admin Delete Question
function deleteQuestion(id) {
    if (!confirm(`Are you sure you want to delete question #${id}?`)) return;

    try {
        const response = dbService.deleteQuestion(id);
        showToast(response.message, 'success');
        loadAdminQuestions();
    } catch (err) {
        showToast(err.message, 'error');
    }
}

// ADMIN USERS TAB
function loadAdminUsers() {
    const tbody = document.getElementById('admin-users-table-body');
    tbody.innerHTML = '<tr><td colspan="7" class="text-center">Loading users list...</td></tr>';

    try {
        const users = dbService.getAdminUsers();
        tbody.innerHTML = '';

        if (users.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted">No users found in database.</td></tr>';
            return;
        }

        users.forEach(u => {
            const tr = document.createElement('tr');
            const dateStr = new Date(u.created_at).toLocaleDateString(undefined, {
                year: 'numeric', month: 'short', day: 'numeric'
            });
            tr.innerHTML = `
                <td><strong>${u.id}</strong></td>
                <td><i class="fas fa-user-circle text-muted"></i> ${escapeHtml(u.username)}</td>
                <td>${escapeHtml(u.email)}</td>
                <td><span class="admin-badge ${u.is_admin ? 'admin' : 'user'}">${u.is_admin ? 'Admin' : 'Player'}</span></td>
                <td><small class="text-muted">${dateStr}</small></td>
                <td>${u.total_attempts}</td>
                <td><strong>${u.high_score !== null ? u.high_score : '-'}</strong></td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center text-danger">Failed to load users list.</td></tr>';
    }
}

// ADMIN ATTEMPTS TAB
function loadAdminAttempts() {
    const tbody = document.getElementById('admin-attempts-table-body');
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">Loading quiz attempts history...</td></tr>';

    try {
        const attempts = dbService.getAdminAttempts();
        tbody.innerHTML = '';

        if (attempts.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted">No attempts found in database.</td></tr>';
            return;
        }

        attempts.forEach(a => {
            const tr = document.createElement('tr');
            const dateStr = new Date(a.completed_at).toLocaleString();
            tr.innerHTML = `
                <td><strong>${a.id}</strong></td>
                <td>${escapeHtml(a.username)} <br><small class="text-muted">${escapeHtml(a.email)}</small></td>
                <td>${a.category_name} <br><small class="text-muted">${a.category_area}</small></td>
                <td><strong>${a.score} / ${a.max_score}</strong></td>
                <td>${a.accuracy}%</td>
                <td><small class="text-muted">${dateStr}</small></td>
            `;
            tbody.appendChild(tr);
        });
    } catch (err) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center text-danger">Failed to load quiz attempts.</td></tr>';
    }
}

// ================= THEME TOGGLE & INITIALIZATION =================
const themeSwitch = document.getElementById('checkbox');

themeSwitch.addEventListener('change', (e) => {
    if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    }
});

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    themeSwitch.checked = true;
    document.documentElement.setAttribute('data-theme', 'dark');
}

// Navigation links bindings
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const viewId = link.getAttribute('data-view');
        showView(viewId);
    });
});

document.getElementById('nav-logo-btn').addEventListener('click', () => {
    if (currentUser) showView('dashboard-view');
});

// Start Session Checks
window.addEventListener('DOMContentLoaded', loadSession);
