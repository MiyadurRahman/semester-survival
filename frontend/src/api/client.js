import axios from "axios";

// One shared axios instance for the whole app.
// From week 4 an interceptor here will add the JWT token to every request.
const client = axios.create({
  baseURL: "/api",
  timeout: 10000,
});

export async function getHealth() {
  const res = await client.get("/health");
  return res.data;
}

/** How the student is doing: stats, money, the time of day and each course. */
export async function getStudent() {
  const res = await client.get("/student");
  return res.data;
}

/**
 * Asks Java to do one activity. Sleep needs no course. The score (0 to 1) is how well the player did
 * the activity's task, like the class quiz. Answers with a message and the new student.
 */
export async function doActivity(activity, course, score) {
  const res = await client.post("/actions", { activity, course, score });
  return res.data;
}

/** What is on the shop's shelves right now: { deal, sections: [{ id, name, items }] }. */
export async function getShop() {
  const res = await client.get("/shop");
  return res.data;
}

/** Buys one thing, like "SINGARA". Answers with a message and the new student. */
export async function buyItem(item) {
  const res = await client.post("/shop/buy", { item });
  return res.data;
}

/** Uses one thing from the bag: eats the food, takes the medicine, or wears the shirt. */
export async function takeFromBag(item) {
  const res = await client.post("/bag/use", { item });
  return res.data;
}

export default client;
