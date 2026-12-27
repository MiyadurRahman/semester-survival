// What the player can do, and where. The keys match the ActivityType enum in Java.

/** The button text for each activity. Some are about one course, so the player picks the course instead. */
export const ACTIONS = {
  ATTEND_CLASS: { label: "Attend class", needsCourse: true },
  ATTEND_LAB: { label: "Do the lab class" },
  SELF_STUDY: { label: "Self-study", needsCourse: true },
  GROUP_STUDY: { label: "Group study", needsCourse: true },
  ASSIGNMENT: { label: "Work on the OOP assignment" },
  TUITION: { label: "Teach the tuition" },
  LOOK_FOR_TUITION: { label: "Look for a tuition job" },
  SLEEP: { label: "Sleep" },
  ADDA: { label: "Hang out with friends" },
  CLUB: { label: "Take part in the club" },
  EXERCISE: { label: "Exercise" },
  SCROLL_PHONE: { label: "Scroll the phone" },
  VISIT_DOCTOR: { label: "See the doctor" },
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
