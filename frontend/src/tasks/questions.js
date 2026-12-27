// The quiz questions. The course keys match the Course enum in Java; CHAT, HEALTH and CLUB are for adda,
// the doctor and the clubs. To add a question: write it with the RIGHT answer first. The game shuffles them.

export const QUESTIONS = {
  // Adda: pick the best thing to say to a friend
  CHAT: [
    { q: "Your friend says: \"I failed my quiz today.\"", answers: ["\"That's tough. Want to study together next time?\"", "\"Haha, I got full marks.\"", "\"Not my problem.\"", "\"Maybe just quit.\""] },
    { q: "A senior asks you to join their project.", answers: ["\"Sounds great! What should I learn first?\"", "\"No, I'm busy forever.\"", "\"Why would I help you?\"", "\"Pay me first.\""] },
    { q: "Someone new is sitting alone at the tea stall.", answers: ["Invite them to your table", "Ignore them", "Take their seat", "Laugh at them"] },
    { q: "Your friend paid for the tea last time.", answers: ["Pay for the tea this time", "Pretend to forget again", "Ask them to pay again", "Leave early"] },
    { q: "Your friends argue: cricket or football?", answers: ["Listen, then share your view politely", "Shout louder than everyone", "Walk away angry", "Insult both teams"] },
    { q: "A friend looks very stressed about exams.", answers: ["Ask how you can help", "Say exams are easy", "Talk only about yourself", "Make fun of them"] },
  ],
  // The doctor: know what is good for your health
  HEALTH: [
    { q: "You have a fever and a headache. What helps first?", answers: ["Rest and drink water", "Run 5 km", "Skip all meals", "Drink only cola"] },
    { q: "How long should a student sleep at night?", answers: ["7 to 9 hours", "2 hours", "13 hours", "Sleep is not needed"] },
    { q: "Medicine for 5 days, and you feel better on day 2.", answers: ["Finish all 5 days", "Stop the medicine", "Take the rest at once", "Give it to a friend"] },
    { q: "The best way to avoid catching a cold?", answers: ["Wash your hands often", "Never open a window", "Eat only sweets", "Share bottles with everyone"] },
    { q: "Too much phone at night most often causes…", answers: ["Poor sleep", "Better eyesight", "More energy", "Growing taller"] },
    { q: "Very stressed before exams. What helps?", answers: ["Short breaks and a walk", "Stay awake all night", "Drink 5 coffees", "Stop eating"] },
  ],
  // The clubs: a bit of everything the clubs do
  CLUB: [
    { q: "Which language is used to build Android apps?", answers: ["Kotlin", "HTML", "SQL", "CSS"] },
    { q: "How many players does a football team have on the field?", answers: ["11", "9", "7", "13"] },
    { q: "What does CPU stand for?", answers: ["Central Processing Unit", "Computer Power Unit", "Central Program Utility", "Control Panel Unit"] },
    { q: "Ohm's law: voltage equals…", answers: ["Current × resistance", "Current + resistance", "Power × time", "Resistance ÷ current"] },
    { q: "What is Git used for?", answers: ["Keeping versions of code", "Drawing pictures", "Sending email", "Playing music"] },
    { q: "How many balls are in one over of cricket?", answers: ["6", "5", "8", "10"] },
  ],

  OOP: [
    { q: "Which keyword makes a class inherit from another class in Java?", answers: ["extends", "implements", "inherits", "super"] },
    { q: "Keeping data private inside a class and using methods to reach it is called…", answers: ["Encapsulation", "Inheritance", "Polymorphism", "Recursion"] },
    { q: "One method name doing different things in different classes is called…", answers: ["Polymorphism", "Encapsulation", "Abstraction", "Compilation"] },
    { q: "Which of these can NOT be created with new?", answers: ["An abstract class", "A normal class", "A String", "An ArrayList"] },
    { q: "How many interfaces can one Java class implement?", answers: ["Many", "Only one", "Two at most", "None"] },
    { q: "Which method runs when a new object is created?", answers: ["The constructor", "main", "toString", "equals"] },
  ],
  OOP_LAB: [
    { q: "What does int x = 7 / 2; give x?", answers: ["3", "3.5", "4", "2"] },
    { q: "Which file holds Java source code?", answers: [".java", ".class", ".jar", ".js"] },
    { q: "How do you compare the text of two Strings a and b?", answers: ["a.equals(b)", "a == b", "a = b", "a.same(b)"] },
    { q: "How do you get the number of items in an ArrayList called list?", answers: ["list.size()", "list.length", "list.length()", "list.count"] },
    { q: "Which loop always runs at least once?", answers: ["do-while", "while", "for", "for-each"] },
    { q: "What does System.out.println(\"Hi\") do?", answers: ["Prints Hi on its own line", "Reads Hi from the keyboard", "Saves Hi to a file", "Nothing"] },
  ],
  DATA_STRUCTURES: [
    { q: "Which works \"last in, first out\"?", answers: ["Stack", "Queue", "Array", "Tree"] },
    { q: "Which works \"first in, first out\"?", answers: ["Queue", "Stack", "Tree", "Hash map"] },
    { q: "Binary search only works if the array is…", answers: ["Sorted", "Empty", "Very small", "Full of strings"] },
    { q: "Worst time to find a number in an unsorted array of n items?", answers: ["O(n)", "O(1)", "O(log n)", "O(n²)"] },
    { q: "In a linked list, each node keeps its data and…", answers: ["A link to the next node", "The size of the list", "Its index", "A copy of the list"] },
    { q: "The top node of a tree is called the…", answers: ["Root", "Leaf", "Child", "Branch"] },
  ],
  DISCRETE_MATH: [
    { q: "How many subsets does a set with 3 elements have?", answers: ["8", "6", "3", "9"] },
    { q: "When is \"p AND q\" true?", answers: ["When both are true", "When either is true", "When only p is true", "When both are false"] },
    { q: "What is 5! (5 factorial)?", answers: ["120", "25", "60", "20"] },
    { q: "The opposite of \"all students passed\" is…", answers: ["Some student did not pass", "No student passed", "All students failed", "Some students passed"] },
    { q: "A ∪ B (A union B) holds the elements that are…", answers: ["In A or in B", "In both A and B", "Only in A", "In neither"] },
    { q: "How many ways can you choose 2 people out of 4?", answers: ["6", "8", "12", "4"] },
  ],
  ENGLISH: [
    { q: "Which sentence is correct?", answers: ["She doesn't like tea.", "She don't like tea.", "She not like tea.", "She doesn't likes tea."] },
    { q: "The plural of \"child\" is…", answers: ["Children", "Childs", "Childes", "Child"] },
    { q: "The past tense of \"go\" is…", answers: ["Went", "Goed", "Gone", "Going"] },
    { q: "The opposite of \"ancient\" is…", answers: ["Modern", "Old", "Huge", "Early"] },
    { q: "I have lived here ___ two years.", answers: ["for", "since", "from", "by"] },
    { q: "Which is a good way to end a formal email?", answers: ["Best regards,", "See ya!", "Bye bye", "Later!"] },
  ],
};
