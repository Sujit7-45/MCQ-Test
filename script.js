// ============================================
// MCQ Test Application - JavaScript
// ============================================

const questions = [
  {
    question: "A _______________ is an instance of class.",
    options: ["code", "object", "variable", "pointer"],
    correctAnswer: 1
  },
  {
    question: "______ is the fundamental building block of object oriented programming language.",
    options: ["Module", "Code", "Object", "Function"],
    correctAnswer: 2
  },
  {
    question: "___________ is one of the ways to achieve polymorphism.",
    options: ["Inheritance", "Data overloading", "Operator overloading", "Message binding"],
    correctAnswer: 2
  },
  {
    question: "Inline is a _________________",
    options: ["variable", "object", "keyword", "class"],
    correctAnswer: 2
  },
  {
    question: "OOP language supports object based features, inheritance and ______________.",
    options: ["Encapsulation", "Polymorphism", "Object identity", "Functions"],
    correctAnswer: 1
  },
  {
    question: "Public, private, protected are ______.",
    options: ["identifiers", "data members", "access specifiers", "type of class"],
    correctAnswer: 2
  },
  {
    question: "The ______ access specifier allows functions or data to be accessible to other parts of the program.",
    options: ["private", "protected", "public", "inherited"],
    correctAnswer: 2
  },
  {
    question: "The variable myNum has the value 5. How to print a variable to the screen?",
    options: [
      `cout<< "My number is", myNum<< endl;`,
      `cout<< "My number is 5" << endl;`,
      `cout<< My number is << myNum<< endl;`,
      `cout<< "My number is" << myNum<< endl;`
    ],
    correctAnswer: 3
  },
  {
    question: "_______ operator links a class to a member.",
    options: ["::", ".", "->", "*"],
    correctAnswer: 0
  },
  {
    question: "One of the methods to stop the execution of the function is by calling the standard ________ function.",
    options: ["goto", "jump", "stop", "exit"],
    correctAnswer: 3
  },
  {
    question: "What is a Constructor?",
    options: [
      "A function called when an instance of a class is initialized.",
      "A function that is called when an instance of a class is deleted.",
      "A special function to change the value of dynamically allocated memory.",
      "A function that is called in order to change the value"
    ],
    correctAnswer: 0
  },
  {
    question: "_________ is a relationship between classes.",
    options: ["Polymorphism", "Inheritance", "Overloading", "Overriding"],
    correctAnswer: 1
  },
  {
    question: "A ________ function is a function that has no body inside its base class.",
    options: ["inline", "friend", "constructor", "pure virtual"],
    correctAnswer: 3
  },
  {
    question: "A continue statement causes execution to skip to ____.",
    options: [
      "the first statement after the loop",
      "the statement following the continue statement",
      "the return 0 statement",
      "the next iteration of the loop"
    ],
    correctAnswer: 3
  },
  {
    question: "In a group of nested loops, which loop is executed the most number of times?",
    options: ["The outermost loop", "The innermost loop", "All loops equally", "Cannot be determined"],
    correctAnswer: 1
  }
];
questions.push(
  {
    question: "The do-while loop executes at least _________.",
    options: ["twice", "never", "once", "four times"],
    correctAnswer: 2
  },
  {
    question: "Which of the following supports polymorphism?",
    options: ["Overloading", "Overriding", "Virtual function", "All of the above"],
    correctAnswer: 3
  },
  {
    question: "Data hiding can be achieved using ____________.",
    options: ["functions", "destructors", "access specifiers", "none"],
    correctAnswer: 2
  },
  {
    question: "This pointer is used to represent ____________.",
    options: [
      "the current object in the member function",
      "the previous object in member function",
      "the next object in member function",
      "none"
    ],
    correctAnswer: 0
  },
  {
    question: "Functions that accept and return objects are known as _________.",
    options: ["inline functions", "friend functions", "object functions", "class member functions"],
    correctAnswer: 2
  },
  {
    question: "The basic unit of OOPs is also known as ________.",
    options: ["class", "object", "structure", "method"],
    correctAnswer: 1
  },
  {
    question: "Which member cannot be accessed by derived classes?",
    options: ["public", "private", "protected", "static"],
    correctAnswer: 1
  },
  {
    question: "Which symbol is used to declare destructor?",
    options: ["*", "%", "~", "$"],
    correctAnswer: 2
  },
  {
    question: "Data ________ refers to conflicting derived classes. Usually occurs while using multiple inheritance.",
    options: ["structure", "analysis", "ambiguity", "conflict"],
    correctAnswer: 2
  },
  {
    question: "Which of the following corresponds to dynamic binding?",
    options: ["abstract class", "overriding", "constructor", "polymorphism"],
    correctAnswer: 1
  },
  {
    question: "In inheritance, which is inherited by private members?",
    options: ["code", "function", "class", "none"],
    correctAnswer: 3
  },
  {
    question: "How many types of inheritance exist in OOPs?",
    options: ["3", "2", "5", "1"],
    correctAnswer: 2
  },
  {
    question: "A pure virtual function is also called ____________.",
    options: ["dummy function", "abstract function", "virtual member", "method"],
    correctAnswer: 1
  },
  {
    question: "Virtual functions are used for ____________.",
    options: ["inheritance", "abstraction", "function overriding", "memory allocation"],
    correctAnswer: 2
  },
  {
    question: "When a class is derived from a class that is already derived, it is called ________.",
    options: ["single inheritance", "multiple inheritance", "multilevel inheritance", "hierarchical inheritance"],
    correctAnswer: 2
  }
);
questions.push(
  {
    question: "Which OOP feature allows the same function name to be used for different types?",
    options: ["Inheritance", "Abstraction", "Polymorphism", "Encapsulation"],
    correctAnswer: 2
  },
  {
    question: "Which OOP concept exposes only necessary information to the user?",
    options: ["Abstraction", "Encapsulation", "Polymorphism", "Overloading"],
    correctAnswer: 0
  },
  {
    question: "Which function gets automatically called when an object is created?",
    options: ["Constructor", "Destructor", "Inline function", "Virtual function"],
    correctAnswer: 0
  },
  {
    question: "Which function is called when an object is destroyed?",
    options: ["Destructor", "Constructor", "Inline function", "Friend function"],
    correctAnswer: 0
  },
  {
    question: "Destructor has the same name as the class but is preceded by ______.",
    options: ["!", "~", "#", "%"],
    correctAnswer: 1
  },
  {
    question: "Which of the following is NOT a type of inheritance?",
    options: ["Multiple", "Hybrid", "Distributed", "Hierarchical"],
    correctAnswer: 2
  },
  {
    question: "Which constructor takes no arguments?",
    options: ["Parameterized constructor", "Default constructor", "Copy constructor", "Inline constructor"],
    correctAnswer: 1
  },
  {
    question: "Which constructor is used to create a copy of another object?",
    options: ["Copy constructor", "Default constructor", "Friend constructor", "Virtual constructor"],
    correctAnswer: 0
  },
  {
    question: "Which keyword is used to define a derived class?",
    options: ["extends", "inherits", "class", "public/private/protected"],
    correctAnswer: 3
  },
  {
    question: "Which of the following is used to access members of a structure through a pointer?",
    options: [".", "->", "::", "*"],
    correctAnswer: 1
  },
  {
    question: "Which of the following gives runtime polymorphism?",
    options: ["Operator overloading", "Function overloading", "Virtual functions", "Constructor overloading"],
    correctAnswer: 2
  },
  {
    question: "Which type of function cannot be a virtual function?",
    options: ["Normal member function", "Constructor", "Destructor", "Inline function"],
    correctAnswer: 1
  },
  {
    question: "Friend function __________.",
    options: [
      "does not have access to private members",
      "is not a member of class but can access private members",
      "must be inside class",
      "must be virtual"
    ],
    correctAnswer: 1
  },
  {
    question: "Which operator is overloaded for object assignment?",
    options: ["+", "=", "-", "[]"],
    correctAnswer: 1
  },
  {
    question: "Which of the following refers to wrapping data and functions into a single unit?",
    options: ["Abstraction", "Encapsulation", "Polymorphism", "Composition"],
    correctAnswer: 1
  }
);
questions.push(
  {
    question: "What is the main feature of encapsulation?",
    options: ["Code hiding", "Data hiding", "Function overloading", "Multiple inheritance"],
    correctAnswer: 1
  },
  {
    question: "Which feature of OOP indicates code reusability?",
    options: ["Polymorphism", "Abstraction", "Inheritance", "Encapsulation"],
    correctAnswer: 2
  },
  {
    question: "Which operator is used to declare a pointer?",
    options: ["&", "*", "%", "@"],
    correctAnswer: 1
  },
  {
    question: "Which type of function allows access to private members of a class?",
    options: ["Member function", "Friend function", "Virtual function", "Constructor"],
    correctAnswer: 1
  },
  {
    question: "What is the size of a boolean data type in C++?",
    options: ["2 bytes", "4 bytes", "1 byte", "8 bytes"],
    correctAnswer: 2
  },
  {
    question: "Which loop checks the condition after execution of its body?",
    options: ["for", "while", "do-while", "nested while"],
    correctAnswer: 2
  },
  {
    question: "Which storage class stores the value throughout the program?",
    options: ["auto", "extern", "register", "static"],
    correctAnswer: 3
  },
  {
    question: "Function overloading is an example of _________.",
    options: ["Compile-time polymorphism", "Run-time polymorphism", "Abstraction", "Encapsulation"],
    correctAnswer: 0
  },
  {
    question: "Which of these cannot be overloaded?",
    options: ["+", "=", "?:", "[]"],
    correctAnswer: 2
  },
  {
    question: "Which concept allows multiple functions with the same name?",
    options: ["Inheritance", "Polymorphism", "Overloading", "Encapsulation"],
    correctAnswer: 2
  },
  {
    question: "Which keyword is used to define a namespace?",
    options: ["ns", "namespace", "using", "static"],
    correctAnswer: 1
  },
  {
    question: "Which keyword is used to allocate memory dynamically?",
    options: ["new", "malloc", "alloc", "create"],
    correctAnswer: 0
  },
  {
    question: "Which keyword is used to free dynamically allocated memory?",
    options: ["delete", "destroy", "free", "remove"],
    correctAnswer: 0
  },
  {
    question: "Which operator is used with 'new' to allocate an array?",
    options: ["{}", "*", "[]", "()"],
    correctAnswer: 2
  },
  {
    question: "Which function is executed automatically before main()?",
    options: ["constructor", "preload()", "startup()", "global object constructor"],
    correctAnswer: 3
  }
);
questions.push(
  {
    question: "Which of the following is used to define a class?",
    options: ["object", "struct", "class", "method"],
    correctAnswer: 2
  },
  {
    question: "How many destructors can a class have?",
    options: ["Only one", "Two", "Multiple", "None"],
    correctAnswer: 0
  },
  {
    question: "Which feature of OOP helps reduce code duplication?",
    options: ["Inheritance", "Polymorphism", "Abstraction", "Overloading"],
    correctAnswer: 0
  },
  {
    question: "Which operator is used to access class members?",
    options: [".", "->", "::", ";"],
    correctAnswer: 0
  },
  {
    question: "Which member of a class is shared by all objects?",
    options: ["public variable", "private variable", "static variable", "friend function"],
    correctAnswer: 2
  },
  {
    question: "Which of the following is required for function overriding?",
    options: [
      "Same name, same parameters",
      "Same name, different parameters",
      "Different name, same parameters",
      "Different name, different parameters"
    ],
    correctAnswer: 0
  },
  {
    question: "Which of the following executes faster?",
    options: ["Inline function", "Virtual function", "Friend function", "Constructor"],
    correctAnswer: 0
  },
  {
    question: "A copy constructor takes argument of type ______.",
    options: ["int", "float", "class reference", "string"],
    correctAnswer: 2
  },
  {
    question: "Which of the following is a valid C++ statement?",
    options: [
      "class Car{};",
      "class Car(){};",
      "class Car[]{};",
      "class Car<> {};",
    ],
    correctAnswer: 0
  },
  {
    question: "Static members are accessed using ________.",
    options: ["object only", "class name only", "pointer only", "namespace"],
    correctAnswer: 1
  },
  {
    question: "Which of the following is an example of run-time polymorphism?",
    options: ["Operator overloading", "Function overloading", "Virtual function overriding", "Default arguments"],
    correctAnswer: 2
  },
  {
    question: "Which keyword prevents a function from overriding?",
    options: ["static", "private", "final", "virtual"],
    correctAnswer: 2
  },
  {
    question: "Which function cannot be inherited?",
    options: ["Constructor", "Destructor", "Private function", "All of these"],
    correctAnswer: 3
  },
  {
    question: "Which type of inheritance has only one base and one derived class?",
    options: ["Multiple", "Multilevel", "Single", "Hybrid"],
    correctAnswer: 2
  },
  {
    question: "Which operator is automatically called when comparing two objects?",
    options: ["==", "=", "<>", "*"],
    correctAnswer: 0
  }
);
questions.push(
  {
    question: "Which operator cannot be overloaded in C++?",
    options: ["+", "=", "::", "[]"],
    correctAnswer: 2
  },
  {
    question: "Which member is not inherited by derived classes?",
    options: ["public", "protected", "private", "static"],
    correctAnswer: 2
  },
  {
    question: "Which keyword is used to derive a class publicly?",
    options: ["inherit", "public", "extends", "base"],
    correctAnswer: 1
  },
  {
    question: "Which of the following is used to overload operators?",
    options: ["constructor", "friend function", "destructor", "virtual function"],
    correctAnswer: 1
  },
  {
    question: "Dynamic memory allocation happens at _______.",
    options: ["compile time", "run time", "link time", "design time"],
    correctAnswer: 1
  },
  {
    question: "Which operator is used to get the address of a variable?",
    options: ["&", "*", "->", "%"],
    correctAnswer: 0
  },
  {
    question: "Which of these keywords is used to handle exceptions?",
    options: ["catch", "throw", "try", "All of these"],
    correctAnswer: 3
  },
  {
    question: "Which block must be used after try block?",
    options: ["throw", "finally", "catch", "default"],
    correctAnswer: 2
  },
  {
    question: "Which keyword is used to manually throw an exception?",
    options: ["error", "throw", "catch", "raise"],
    correctAnswer: 1
  },
  {
    question: "Which function is invoked when using delete operator?",
    options: ["constructor", "destructor", "free()", "remove()"],
    correctAnswer: 1
  },
  {
    question: "Which pointer stores the address of the current object?",
    options: ["self", "object", "this", "ptr"],
    correctAnswer: 2
  },
  {
    question: "Which of the following is not a basic data type in C++?",
    options: ["int", "float", "double", "string"],
    correctAnswer: 3
  },
  {
    question: "Which statement is used to exit only the current loop?",
    options: ["stop", "exit", "break", "cancel"],
    correctAnswer: 2
  },
  {
    question: "Which statement is used to skip the current iteration of loop?",
    options: ["break", "skip", "continue", "exit"],
    correctAnswer: 2
  },
  {
    question: "Which of the following executes before main()?",
    options: ["constructor", "static object constructor", "inline function", "public function"],
    correctAnswer: 1
  }
);
questions.push(
  {
    question: "Which allows access to specific data without accessing preceding data items?",
    options: ["sequential file", "random file", "get file", "put file"],
    correctAnswer: 1
  },
  {
    question: "Which of the following gives the memory address of a variable pointed to by pointer a?",
    options: ["a", "*a", "&a", "address(a)"],
    correctAnswer: 2
  },
  {
    question: "Which one of the following is an invalid variable name?",
    options: ["1count", "count", "count1", "count_1"],
    correctAnswer: 0
  },
  {
    question: "Which integer can hold both positive and negative values?",
    options: ["Unsigned", "Positive", "Negative", "Signed"],
    correctAnswer: 3
  },
  {
    question: "Elements of an array can be accessed by providing an integer expression called?",
    options: ["superscripts", "elements", "values", "subscripts"],
    correctAnswer: 3
  },
  {
    question: "The second element of the array int zones[5] = {43,54,56,76,78} can be accessed by?",
    options: ["zones[2]", "zones[1]", "zones[3]", "zones[4]"],
    correctAnswer: 1
  },
  {
    question: "Declaration of a 2D array called list with dimensions 4x9 is represented as?",
    options: ["int list[4][9]", "int list[9][4]", "int list[4,9]", "int list[9,4]"],
    correctAnswer: 0
  },
  {
    question: "Which function detects the end of file?",
    options: ["eof()", "getline()", "putline()", "clear()"],
    correctAnswer: 0
  },
  {
    question: "Which is not a type of scope in C++?",
    options: ["Global", "Local", "File", "Function"],
    correctAnswer: 3
  },
  {
    question: "Which operator is correct to compare two variables?",
    options: [":=", "=", "equal", "=="],
    correctAnswer: 3
  },
  {
    question: "Variables declared inside a function are called?",
    options: ["local", "global", "scope", "external"],
    correctAnswer: 0
  },
  {
    question: "Most statements in C++ program should end with?",
    options: ["a full stop (.)", "a comma (,)", "a semicolon (;)", "a colon (:)"],
    correctAnswer: 2
  },
  {
    question: "Which is a newline character in C++?",
    options: ["end", "endl", "\\t", ";"],
    correctAnswer: 1
  },
  {
    question: "If and switch statements are called as?",
    options: ["iteration", "jump", "selection", "conditional"],
    correctAnswer: 2
  },
  {
    question: "The switch expression must be of type?",
    options: ["char, float", "float, int", "int, char", "char, float"],
    correctAnswer: 2
  }
);
questions.push(
  {
    question: "Find the error in following code: if (x=100) cout<<\"x is 100\";",
    options: [
      "100 should be enclosed in quotations",
      "There is no semicolon at the end of first line",
      "Equals to operator mistake",
      "Variable x should not be inside quotation"
    ],
    correctAnswer: 2
  },
  {
    question: "Looping in a program means?",
    options: [
      "jumping to the specified branch of program",
      "repeat the specified lines of code",
      "execute only once",
      "jump to random location of the program"
    ],
    correctAnswer: 1
  },
  {
    question: "The last index of strings contains which null-terminated character?",
    options: ["\\1", "\\t", "\\0", "\\n"],
    correctAnswer: 2
  },
  {
    question: "If the type specifier of parameters of a function is followed by an ampersand (&), that function call is?",
    options: [
      "pass by value",
      "pass by reference",
      "array of structures",
      "array of structures pointers"
    ],
    correctAnswer: 1
  },
  {
    question: "getline() and write() are _______ oriented functions.",
    options: ["line", "character", "data", "integer"],
    correctAnswer: 0
  },
  {
    question: "The general form of assignment operator is?",
    options: [
      "variable_name=expression",
      "datatype=expression",
      "variable=expression",
      "datatype=expression"
    ],
    correctAnswer: 0
  },
  {
    question: "In case of pass by reference?",
    options: [
      "the values of those variables are passed to the function so that it can manipulate them",
      "the location of variable in memory is passed to the function so it can use the same memory area",
      "the function declaration should contain ampersand (&) in its type declaration",
      "the function declaration should contain asterisk (*) in its type declaration"
    ],
    correctAnswer: 1
  },
  {
    question: "Overloaded functions are?",
    options: [
      "very long functions that can hardly run",
      "two or more functions with the same name but different number of parameters or type",
      "short functions that can easily modified",
      "one function containing another one or more functions inside it"
    ],
    correctAnswer: 1
  },
  {
    question: "________ function is a function in which expansion of the function takes place rather than execution.",
    options: ["Friend", "Inline", "Recursive", "Member"],
    correctAnswer: 1
  },
  {
    question: "The name of a function, variable or class is called?",
    options: ["libraries", "stream", "identifiers", "keywords"],
    correctAnswer: 2
  },
  {
    question: ">> is called as ______ operator.",
    options: ["insertion", "extraction", "greater than", "lesser than"],
    correctAnswer: 1
  },
  {
    question: "<< is called as ______ operator.",
    options: ["insertion", "extraction", "greater than", "lesser than"],
    correctAnswer: 0
  },
  {
    question: "?: is a ________.",
    options: ["ternary operator", "not an operator", "bitwise operator", "shift operator"],
    correctAnswer: 0
  },
  {
    question: "Arguments of functions are separated with?",
    options: ["comma (,)", "semicolon (;)", "colon (:)", "dot (.)"],
    correctAnswer: 0
  },
  {
    question: "_________ is a variable that preserves its value between function calls.",
    options: ["extern", "auto", "register", "static"],
    correctAnswer: 3
  }
);
questions.push(
  {
    question: "________ supports simultaneous input and output operations on file.",
    options: ["ifstream", "fopen", "ostream", "fstream"],
    correctAnswer: 3
  },
  {
    question: "________ is a default access specifier for members of class in C++.",
    options: ["protected", "public", "private", "default"],
    correctAnswer: 2
  },
  {
    question: "A Class can have how many destructor?",
    options: ["1", "2", "3", "4"],
    correctAnswer: 0
  },
  {
    question: "The parameter list in function overloading must differ by?",
    options: ["Number of functions", "Function Size", "Function Name", "Number of argument"],
    correctAnswer: 3
  },
  {
    question: "Data members is also called?",
    options: ["Attribute", "Method", "Class", "Object"],
    correctAnswer: 0
  },
  {
    question: "In how many ways is polymorphism achieved in C++?",
    options: ["2", "1", "3", "4"],
    correctAnswer: 2
  },
  {
    question: "A __________ is a special method used to initialize the instance variable of a class.",
    options: ["Member function", "Destructor", "Constructor", "Structure"],
    correctAnswer: 2
  },
  {
    question: "The ______ keyword brings the members of a namespace into view.",
    options: ["view", "using", "additive", "show"],
    correctAnswer: 1
  },
  {
    question: "If class A inherits from class B, then B is called _______ of A. A is called ________ of B.",
    options: [
      "Super class, Sub class",
      "Subclass, Super class",
      "Abstract class, Base Class",
      "Child class, Sub Class"
    ],
    correctAnswer: 0
  },
  {
    question: "________ is the mechanism which allows a class A to inherit properties of a class B.",
    options: ["Data abstraction", "Encapsulation", "Inheritance", "Polymorphism"],
    correctAnswer: 2
  },
  {
    question: "The mechanism that binds code and data together and keeps them secure from outside world is known as?",
    options: ["Abstraction", "Encapsulation", "Inheritance", "Polymorphism"],
    correctAnswer: 1
  },
  {
    question: "Function overloading, operator overloading and virtual functions are the means for implementing ________.",
    options: ["Abstraction", "Encapsulation", "Inheritance", "Polymorphism"],
    correctAnswer: 3
  },
  {
    question: "To overload an operator _______ keyword must be used along with the operator to be overloaded.",
    options: ["Over", "Overload", "void", "operator"],
    correctAnswer: 3
  },
  {
    question: "The first index number in an array starts with ________ and the index number of an array of size n will be ________.",
    options: ["0, n-1", "1, n-1", "0, n", "1, n"],
    correctAnswer: 0
  },
  {
    question: "What is the output of the program: #include<iostream.h> void main() { int n=1; cout<<endl<<\"The numbers are;\"<<endl; do { cout <<n<<\"\\t\"; n++; } while (n<=100); cout <<endl; }",
    options: [
      "Prints numbers 0 to 99",
      "Prints numbers 1 to 99",
      "Prints numbers 0 to 100",
      "Print numbers 1 to 100"
    ],
    correctAnswer: 3
  }
);
questions.push(
  {
    question: "Which of the following is not a keyword?",
    options: ["inherit", "auto", "extern", "void"],
    correctAnswer: 0
  },
  {
    question: "The expression 5/2 in C++ is evaluated to ____________.",
    options: ["2", "3", "2.5", "0"],
    correctAnswer: 0
  },
  {
    question: "The result of the expression 15%3 in C++ is ___________.",
    options: ["5", "3", "0", "error"],
    correctAnswer: 2
  },
  {
    question: "Which of the following is not a bitwise operator?",
    options: ["`", ">>", "&", "*"],
    correctAnswer: 3
  },
  {
    question: "_____________ is a scope resolution operator.",
    options: [":", "::", ":=", "=:"],
    correctAnswer: 1
  },
  {
    question: "_______________ operator has the highest priority among the following.",
    options: ["=", "+", "::", "()"],
    correctAnswer: 2
  },
  {
    question: "An ____________ is a collection of elements of same data type.",
    options: ["structure", "union", "class", "array"],
    correctAnswer: 3
  },
  {
    question: "A function that does not return a value will have return type ________________.",
    options: ["int", "void", "float", "char"],
    correctAnswer: 1
  },
  {
    question: "____________ operator has the lowest priority.",
    options: [",", "++", "*", "+"],
    correctAnswer: 0
  },
  {
    question: "________________ is an increment operator",
    options: ["+", ">", "++", "?:"],
    correctAnswer: 2
  },
  {
    question: "_________ variables can be initialized only once.",
    options: ["void", "static", "const", "int"],
    correctAnswer: 1
  },
  {
    question: "Static variables can be ______________.",
    options: ["cannot be created", "initialized only once", "a constant", "a class"],
    correctAnswer: 1
  },
  {
    question: "Which of the following is true?",
    options: [
      "presents the standard output stream in C++.",
      "cout declared in the conio standard file.",
      "cout is declared as constants.",
      "cout does nothing in C++ program."
    ],
    correctAnswer: 0
  },
  {
    question: "What is the syntax of friend function?",
    options: ["friend class1 Class2;", "friend class;", "friend class", "classfriend"],
    correctAnswer: 0
  },
  {
    question: "Which of the following is not a type of constructor?",
    options: ["Copy constructor.", "Friend constructor.", "Default constructor.", "Parameterized constructor."],
    correctAnswer: 1
  }
);



// Application state
let currentQuestionIndex = 0;
let selectedAnswers = []; // Array to store user's selected answers
let submittedAnswers = []; // Array to track which questions have been submitted
let score = 0;

// Initialize the application when the page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeTest();
});

/**
 * Initialize the test application
 */
function initializeTest() {
    // Initialize selectedAnswers array with null values
    selectedAnswers = new Array(questions.length).fill(null);
    submittedAnswers = new Array(questions.length).fill(false);
    currentQuestionIndex = 0;
    score = 0;
    
    // Update total questions count
    document.getElementById('totalQuestions').textContent = questions.length;
    document.getElementById('totalScore').textContent = questions.length;
    
    // Load the first question
    loadQuestion(currentQuestionIndex);
    updateProgressBar();
    updateNavigationButtons();
}

/**
 * Load and display a question
 * @param {number} index - The index of the question to load
 */
function loadQuestion(index) {
    // Validate index
    if (index < 0 || index >= questions.length) {
        return;
    }
    
    const question = questions[index];
    
    // Update question text
    document.getElementById('questionText').textContent = question.question;
    
    // Update question counter
    document.getElementById('currentQuestion').textContent = index + 1;
    
    // Clear previous options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    // Create option elements
    const optionLabels = ['A', 'B', 'C', 'D'];
    question.options.forEach((option, optionIndex) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.setAttribute('data-option-index', optionIndex);
        
        // Add label
        const label = document.createElement('div');
        label.className = 'option-label';
        label.textContent = optionLabels[optionIndex];
        
        // Add text
        const text = document.createElement('div');
        text.className = 'option-text';
        text.textContent = option;
        
        optionElement.appendChild(label);
        optionElement.appendChild(text);
        
        // Add click event listener
        if (!submittedAnswers[index]) {
            optionElement.addEventListener('click', () => selectOption(optionIndex));
        }
        
        // Mark as selected if this was the previously selected answer
        if (selectedAnswers[index] === optionIndex) {
            optionElement.classList.add('selected');
        }
        
        // If answer was submitted, show correct/incorrect styling
        if (submittedAnswers[index]) {
            optionElement.classList.add('disabled');
            if (optionIndex === question.correctAnswer) {
                optionElement.classList.add('correct');
            } else if (optionIndex === selectedAnswers[index] && optionIndex !== question.correctAnswer) {
                optionElement.classList.add('incorrect');
            }
        }
        
        optionsContainer.appendChild(optionElement);
    });
    
    // Update feedback message if answer was submitted
    updateFeedbackMessage(index);
    
    // Update navigation buttons
    updateNavigationButtons();
}

/**
 * Handle option selection
 * @param {number} optionIndex - The index of the selected option
 */
function selectOption(optionIndex) {
    // Don't allow selection if already submitted
    if (submittedAnswers[currentQuestionIndex]) {
        return;
    }
    
    // Remove previous selection
    const options = document.querySelectorAll('.option');
    options.forEach(option => {
        option.classList.remove('selected');
    });
    
    // Mark new selection
    options[optionIndex].classList.add('selected');
    selectedAnswers[currentQuestionIndex] = optionIndex;
}

/**
 * Submit the current answer
 */
function submitAnswer() {
    // Check if an option is selected
    if (selectedAnswers[currentQuestionIndex] === null) {
        alert('Please select an answer before submitting.');
        return;
    }
    
    // Check if already submitted
    if (submittedAnswers[currentQuestionIndex]) {
        return;
    }
    
    // Mark as submitted
    submittedAnswers[currentQuestionIndex] = true;
    
    // Check if answer is correct
    const question = questions[currentQuestionIndex];
    const isCorrect = selectedAnswers[currentQuestionIndex] === question.correctAnswer;
    
    if (isCorrect) {
        score++;
    }
    
    // Update UI to show correct/incorrect answers
    const options = document.querySelectorAll('.option');
    options.forEach((option, index) => {
        option.classList.add('disabled');
        option.removeEventListener('click', selectOption);
        
        if (index === question.correctAnswer) {
            option.classList.add('correct');
        } else if (index === selectedAnswers[currentQuestionIndex] && !isCorrect) {
            option.classList.add('incorrect');
        }
    });
    
    // Show feedback message
    updateFeedbackMessage(currentQuestionIndex);
    
    // Update navigation buttons
    updateNavigationButtons();
    
    // Check if all questions are answered
    if (submittedAnswers.every(submitted => submitted === true)) {
        setTimeout(() => {
            showResults();
        }, 2000);
    } else {
        // Show next button
        document.getElementById('submitBtn').style.display = 'none';
        document.getElementById('nextBtn').style.display = 'inline-block';
    }
}

/**
 * Update feedback message based on answer
 * @param {number} index - The index of the question
 */
function updateFeedbackMessage(index) {
    const feedbackMessage = document.getElementById('feedbackMessage');
    
    if (!submittedAnswers[index]) {
        feedbackMessage.classList.remove('show', 'correct', 'incorrect');
        return;
    }
    
    const question = questions[index];
    const isCorrect = selectedAnswers[index] === question.correctAnswer;
    
    feedbackMessage.classList.add('show');
    
    if (isCorrect) {
        feedbackMessage.classList.add('correct');
        feedbackMessage.classList.remove('incorrect');
        feedbackMessage.textContent = '✓ Correct! Well done!';
    } else {
        feedbackMessage.classList.add('incorrect');
        feedbackMessage.classList.remove('correct');
        feedbackMessage.textContent = `✗ Incorrect. The correct answer is: ${question.options[question.correctAnswer]}`;
    }
}

/**
 * Navigate to the next question
 */
function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion(currentQuestionIndex);
        updateProgressBar();
        
        // Hide next button and show submit button if not submitted
        if (!submittedAnswers[currentQuestionIndex]) {
            document.getElementById('submitBtn').style.display = 'inline-block';
            document.getElementById('nextBtn').style.display = 'none';
        } else {
            document.getElementById('submitBtn').style.display = 'none';
            document.getElementById('nextBtn').style.display = 'inline-block';
        }
    }
}

/**
 * Navigate to the previous question
 */
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        loadQuestion(currentQuestionIndex);
        updateProgressBar();
        
        // Update button visibility based on submission status
        if (!submittedAnswers[currentQuestionIndex]) {
            document.getElementById('submitBtn').style.display = 'inline-block';
            document.getElementById('nextBtn').style.display = 'none';
        } else {
            document.getElementById('submitBtn').style.display = 'none';
            document.getElementById('nextBtn').style.display = 'inline-block';
        }
    }
}

/**
 * Update the progress bar
 */
function updateProgressBar() {
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
}

/**
 * Update navigation buttons state
 */
function updateNavigationButtons() {
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    // Disable previous button on first question
    prevBtn.disabled = currentQuestionIndex === 0;
    
    // Disable next button on last question (unless showing results)
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.style.display = submittedAnswers[currentQuestionIndex] ? 'none' : 'inline-block';
    }
}

/**
 * Show final results
 */
function showResults() {
    // Hide main content
    document.querySelector('.main-content').style.display = 'none';
    document.querySelector('.header').style.display = 'none';
    
    // Show results section
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.style.display = 'block';
    
    // Update score display
    document.getElementById('finalScore').textContent = score;
    const percentage = Math.round((score / questions.length) * 100);
    document.getElementById('scorePercentage').textContent = percentage + '%';
    
    // Add color based on performance
    const scorePercentage = document.getElementById('scorePercentage');
    if (percentage >= 80) {
        scorePercentage.style.color = '#4caf50';
    } else if (percentage >= 60) {
        scorePercentage.style.color = '#ff9800';
    } else {
        scorePercentage.style.color = '#f44336';
    }
}

/**
 * Reset the test to start over
 */
function resetTest() {
    // Reset state
    currentQuestionIndex = 0;
    selectedAnswers = new Array(questions.length).fill(null);
    submittedAnswers = new Array(questions.length).fill(false);
    score = 0;
    
    // Show main content and header
    document.querySelector('.main-content').style.display = 'block';
    document.querySelector('.header').style.display = 'block';
    
    // Hide results section
    document.getElementById('resultsSection').style.display = 'none';
    
    // Reset buttons
    document.getElementById('submitBtn').style.display = 'inline-block';
    document.getElementById('nextBtn').style.display = 'none';
    
    // Reload first question
    loadQuestion(0);
    updateProgressBar();
    updateNavigationButtons();
}

// ============================================
// Additional Features (Optional Enhancements)
// ============================================

/**
 * Keyboard navigation support
 * Add keyboard shortcuts for better accessibility
 */
document.addEventListener('keydown', function(event) {
    // Don't handle keyboard events if results are showing
    if (document.getElementById('resultsSection').style.display === 'block') {
        return;
    }
    
    // Arrow keys for navigation
    if (event.key === 'ArrowLeft' && currentQuestionIndex > 0) {
        previousQuestion();
    } else if (event.key === 'ArrowRight' && currentQuestionIndex < questions.length - 1) {
        if (submittedAnswers[currentQuestionIndex]) {
            nextQuestion();
        }
    }
    
    // Number keys (1-4) for selecting options
    const key = parseInt(event.key);
    if (key >= 1 && key <= 4) {
        const optionIndex = key - 1;
        if (optionIndex < questions[currentQuestionIndex].options.length) {
            selectOption(optionIndex);
        }
    }
    
    // Enter key to submit
    if (event.key === 'Enter' && !submittedAnswers[currentQuestionIndex]) {
        submitAnswer();
    }
});

