import type { Course } from "../types/course";

export const courses: Course[] = [
  // add courses here
  {
    id: "000000",
    code: "CPRG101",
    title: "Introduction to Programming",
    description:
      "This course introduces fundamental programming concepts using a high-level programming language. Students learn variables, data types, conditional logic, loops, functions, and basic debugging techniques. Emphasis is placed on problem-solving and algorithmic thinking through hands-on coding exercises.",
    credits: 3,
    termNum: 1,
    delivery: "In-person",
    note: "No prior programming experience is required; this course forms the foundation for all subsequent software development courses.",
  },

  {
    id: "111111",
    code: "CPRG201",
    title: "Object-Oriented Programming",
    description:
      "This course focuses on object-oriented programming (OOP) principles such as classes, objects, inheritance, polymorphism, and encapsulation. Students design and implement modular, reusable code while learning best practices for software structure and maintainability.",
    credits: 4,
    termNum: 2,
    delivery: "In-person",
    preReqs: ["CPRG101"],
    note: "Strong logical thinking skills are essential, as this course introduces more complex program design concepts.",
  },

  {
    id: "222222",
    code: "CPRG210",
    title: "Data Structures and Algorithms",
    description:
      "Students study essential data structures including arrays, lists, stacks, queues, trees, and hash tables. The course also covers algorithm design, searching, sorting, and Big-O complexity analysis to evaluate performance and efficiency.",
    credits: 4,
    termNum: 3,
    delivery: "In-person",
    preReqs: ["CPRG201"],
    note: "This course is mathematically and conceptually intensive and is critical for technical interviews and advanced development work.",
  },

  {
    id: "333333",
    code: "CPRG301",
    title: "Software Engineering Priciples",
    description:
      "This course introduces software engineering methodologies, including Agile and Waterfall models. Topics include requirements analysis, system design, version control, testing strategies, documentation, and team collaboration using industry-standard tools.",
    credits: 3,
    termNum: 3,
    delivery: "In-person",
    preReqs: ["CPRG201"],
    note: "",
  },

  {
    id: "444444",
    code: "CPRG320",
    title: "Web and Application Development",
    description:
      "This course covers the design and development of modern web and application-based software. Students learn front-end and back-end development concepts, APIs, databases, and deployment strategies while building a full-stack application.",
    credits: 4,
    termNum: 4,
    delivery: "In-person",
    preReqs: ["CPRG201", "CPRG301"],
    note: "Students are expected to complete a comprehensive capstone-style project by the end of the course.",
  },
];
