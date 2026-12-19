# Phaser guide: a student who walks around campus

## The idea
You walk your student around a campus map. Go to a building, press **E**, and choose what to do there.
Each choice uses one time slot: morning, noon, afternoon or night.

| Part | Its job |
| --- | --- |
| **Phaser** | The campus: map, walking, walls, animations |
| **React** | Everything on top: menus, character creation, stat bars, choice windows, marksheet |
| **Java** | All the rules: energy, stress, money, knowledge, exams, events |

Phaser never decides a rule. It only tells Java "the player chose self-study", and Java answers with
what happened. So the Java code we already wrote stays exactly as it is.

## What happens when you press E
1. Phaser sees the student is next to the library and tells React.
2. React shows a window: "Self-study" or "Group study".
3. The player picks one, and React sends it to Java.
4. Java runs the activity and returns the new stats and a message.
5. React updates the bars, the clock moves on, and the student can walk again.

## Places on the map
| Place | What you can do there |
| --- | --- |
| Classroom | Attend class |
| Computer lab | Lab class |
| Library | Self-study, group study, assignments |
| Your room (hall, mess or home) | Sleep, self-study, scroll the phone |
| Tea stall | Adda with friends |
| Game house | Play games with friends |
| Club room | Club activity |
| Football field | Play football, exercise |
| Student's house | Tuition job |
| Notice board | Look for a tuition job |
| Clinic | Visit the doctor |

## What changes in the plan
**The game is played one slot at a time, not one week at a time.** This replaces the weekly planner.
It also makes the Java part simpler: a random event can appear between two slots, so we never have to
pause in the middle of a week.

**A semester has 392 slots** (14 weeks x 7 days x 4). At 10 seconds each that is over an hour.
So we need a **"Do the same as last week"** button, and the game must save after every slot.

## Steps
1. **Done: the pixel campus.** You can walk around, and every place opens a window.
2. **Finish the Java rules.** The other activities, playing one slot, days and weeks, exams, events.
3. **Save games and the API.** React needs these to talk to Java.
4. **Connect one place.** Library, self-study, Java, new stats on the screen. When this works, the
   hardest part is done.
5. **Connect all the other places,** then the clock, stat bars and event cards.
6. **Character creation.** Pick one of the 6 characters, a name, a home and two traits.
7. **Polish.** A tea stall and rickshaw of our own, Bangla signs, sound, night-time lighting.

## Where the code is
Everything is in `frontend/src/`.

| File | What it does |
| --- | --- |
| `game/campusMap.js` | The map: buildings, paths, trees, and what you can do in each place |
| `game/CampusScene.js` | Walking, walls, the camera and "Press E" |
| `game/CampusGame.jsx` | Puts Phaser inside a React page |
| `game/bus.js` | Carries messages between Phaser and React |
| `pages/CampusPage.jsx` | The campus page |
| `components/PlaceWindow.jsx` | The window that opens when you enter a place |
| `assets/campus-tiles.png` | All the pictures: 486 tiles of 16 x 16 pixels |

### Try changing something
- **Walk faster:** change `WALKING_SPEED` in `CampusScene.js`.
- **Move a building:** change its `x` and `y` in `BUILDINGS` in `campusMap.js`.
- **Use another character:** add 81 to each number in `STANDING` in `CampusScene.js`.

After changing the map, run `npm test`. It checks that the player can still walk to every place.

## Phaser words to know
| Word | Meaning |
| --- | --- |
| **Scene** | One screen of the game, like the campus |
| **preload()** | Loads pictures and sounds |
| **create()** | Runs once and puts everything on the screen |
| **update()** | Runs about 60 times a second. Walking happens here |
| **Sprite** | A picture that can move and animate |
| **Collider** | Stops two things from walking through each other |
| **Tilemap** | A big map made from small square pictures |

## Art
The pictures are Kenney's "RPG Urban Pack" (kenney.nl/assets/rpg-urban-pack). It is free to use (CC0 licence).

## Things to watch out for
- **Typing in React:** Phaser holds on to the keys it uses, so letters like W, A, S, D and E may not type
  in a text box while the campus is open. Keep text boxes, like the student's name, on other screens.
- **Size:** Phaser makes the website bigger, about 500 KB to download in total. Load the campus page only
  when it is needed, so the login page stays fast.
- **Phones:** there is no keyboard on a phone, so this version is for computers.
