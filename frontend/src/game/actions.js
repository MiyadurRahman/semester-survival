// What the player can do, and where. The keys match the ActivityType enum in Java.

/**
 * The button text for each activity. Some are about one course, so the player picks the course instead.
 * Every activity has a task (see src/tasks): it runs first, and its score goes to Java with the activity.
 *   quiz    questions about a topic: the course, or CHAT, HEALTH, CLUB
 *   focus   click the notes, not the phones
 *   typing  type lines of Java code
 *   math    the child's sums
 *   find    click the tuition offers on the notice board
 *   timing  press when the marker is in the green
 */
export const ACTIONS = {
  ATTEND_CLASS: { label: "Attend class", needsCourse: true, task: "quiz" },
  ATTEND_LAB: { label: "Do the lab class", task: "typing" },
  SELF_STUDY: { label: "Self-study", needsCourse: true, task: "focus" },
  GROUP_STUDY: { label: "Group study", needsCourse: true, task: "focus" },
  ASSIGNMENT: { label: "Work on the OOP assignment", task: "typing" },
  TUITION: { label: "Teach the tuition", task: "math" },
  LOOK_FOR_TUITION: { label: "Look for a tuition job", task: "find" },
  SLEEP: { label: "Sleep", task: "timing", hint: "Breathe slowly: press when the marker is in the green to fall asleep." },
  ADDA: { label: "Hang out with friends", task: "quiz", topic: "CHAT" },
  CLUB: { label: "Take part in the club", task: "quiz", topic: "CLUB" },
  EXERCISE: { label: "Exercise", task: "timing", hint: "Keep your running pace: press when the marker is in the green." },
  SCROLL_PHONE: { label: "Scroll the phone", task: "timing", hint: "Put the phone down in time: press when the marker is in the green." },
  VISIT_DOCTOR: { label: "See the doctor", task: "quiz", topic: "HEALTH" },
};

/** Every place on the campus, and what can be done there. Inside a building, each spot offers some of these. */
export const PLACE_ACTIONS = {
  Classroom: ["ATTEND_CLASS"],
  Library: ["SELF_STUDY", "GROUP_STUDY", "ASSIGNMENT"],
  "Computer lab": ["ATTEND_LAB"],
  Clinic: ["VISIT_DOCTOR"],
  "Game house": ["ADDA"],
  "Your room": ["SLEEP", "SELF_STUDY", "SCROLL_PHONE"],
  "Club room": ["CLUB"],
  "Student's house": ["TUITION"],
  "Tea stall": ["ADDA"],
  "Notice board": ["LOOK_FOR_TUITION"],
  "Football field": ["EXERCISE"],
};

/** The actions to show for a place, or only those of the spot the player is standing at. */
export function actionsFor(place) {
  return (PLACE_ACTIONS[place.name] ?? [])
    .filter((activity) => !place.only || place.only.includes(activity))
    .map((activity) => ({ activity, ...ACTIONS[activity] }));
}
