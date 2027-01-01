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
1. Phaser sees the student is at the reading table inside the library, and tells React.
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
4. **Done: connect the first places.** The library, classroom and your room now ask Java to run
   self-study, attend class and sleep (`POST /api/actions`), and the bars show the real energy and
   health. For now there is one ready-made student, Rafi, who is lost when the server restarts.
5. **Done: inside the buildings.** Press E at a door to walk into it. Every building has its own room:
   desks and a blackboard in the classroom, bookshelves in the library, beds in your room, and so on.
   The club room has five clubs: Sports Club, Developer Hub, Computer Club, App Forum and EEE Club.
   Every room is 20 x 11 tiles, so it fills the screen. Press E at a thing inside (the bed, a desk, a club)
   to do what it is for. Walk out of the door to go back.
6. **Done: connect all the other places.** All 13 Java activities are connected: every spot inside a building
   and the tea stall, notice board and football field. When a game rule says no ("The club only meets in the
   afternoon"), the window shows the reason and the clock does not move. The first club visit makes you a member.
7. **Done: a task for every activity.** Inside a building, every spot has a yellow arrow, its name and a glow on
   the floor, and a banner lists what there is to do. Every activity needs a small task, not one click:
   - quiz: class (about the course), adda (what to say to a friend), the doctor (health), the club
   - focus: self-study and group study (click the notes, not the phones)
   - typing: the assignment and the lab (type lines of Java)
   - math: tuition (the child's sums) · find: the notice board (click the tuition offers)
   - timing: exercise, sleep and the phone (press when the marker is in the green)

   The score, from 0 to 1, goes to Java with the activity. A better score gives more of the good part (knowledge,
   energy, pay, health, friends, stress relief); a score of 0 still gives 40%, and costs stay the same.
   If a rule says no right now ("The club only meets in the afternoon"), the window says so before the task.
8. **Done: quests.** Java always gives the player 1 main quest and 2 side quests (`game/quest/` in the backend).
   The main quests first follow a short story (first OOP class, tea with friends, a tuition job, the first
   tuition, the assignment, the lab, a nap), then new random quests come forever. A finished quest gives XP
   and sometimes money, energy or less stress; every 100 XP is a new level. The quest panel is in the top-right,
   the level bar in the status panel, and a bouncing "!" on the campus shows where the main quest is.
9. **Done: the campus shop.** A new building on the right of the map (the map is now 56 tiles wide) with four
   sections inside: food & drinks, stationery & books, pharmacy, gadgets & clothes. Each shows 3 random things from
   `Catalog` in Java, new ones at every time of day, and one thing is the deal of the day (30% off). What you buy
   goes in the bag (press B): food and medicine are used from there, a shirt is worn (it changes your colour),
   and a tool like the study lamp works by itself, because a `Tool` is also a `Trait`.
   Every item has a 12 x 12 pixel icon that we drew ourselves (`game/itemIcons.js`), shown in the shop, in the
   bag's slots, and in the player's hand: pick a thing in the bag and press "Hold in hand". The game stands
   still while the bag is open.
   A fifth corner sells caps, glasses, a gamchha, a scarf and a backpack, and the clothes corner also sells pants.
   Java keeps what you wear (one thing per place on the body: `Slot` in the shop package). `player.js` recolours
   the shirt and pants, and `game/outfits.js` paints the accessories into every frame of the player, measured from
   the top of the head, so they stay in place while walking. Wearing is only for the look.
10. **Done: the opening story.** It starts with a prologue on a black screen (`components/Prologue.jsx`), five short
    animated scenes: the HSC result (the GPA counts up to 5.00 and a "GOLDEN A+" stamp lands), the admission letter
    (with an "ADMITTED" stamp), home at sunset (Ammu packs pitha), the night bus to Dhaka, and the game's title:
    "Your mission: survive the semester." The pictures are drawn by us as pixel grids (`game/prologueArt.js`).
    Then on the campus, black cinema bars slide in, "Semester 1 ·
    Day 1" appears, and the camera flies over the Classroom, Library, Tea stall and Campus shop with a line about
    each. Then a senior, Tanvir bhai, walks up and talks to you by your own name, and sends you to your first
    class. Space goes on, Esc skips it all. The browser remembers it was seen; "Replay intro" plays it again.
    Phaser moves the camera and the senior (`game/intro.js`, where all the words are); React shows the words
    (`components/IntroOverlay.jsx`). They talk over the bus.
11. **Then:** the clock, days and weeks, and event cards.
12. **Character creation.** Pick one of the 6 characters, a name, a home and two traits.
13. **Polish.** A rickshaw of our own, Bangla signs, sound, night-time lighting.

## Where the code is
Everything is in `frontend/src/`.

| File | What it does |
| --- | --- |
| `game/campusMap.js` | The map: buildings, paths and trees |
| `game/actions.js` | What you can do in each place, and the button text for each Java activity |
| `game/CampusScene.js` | The campus: walls, the camera, the small map and "Press E" |
| `game/interiors.js` | The inside of each building: furniture, people, and the spots where E does something |
| `game/InteriorScene.js` | Shows one room, and takes the player back out through the door |
| `game/player.js` | The walking student, used on the campus and in every room |
| `game/CampusGame.jsx` | Puts Phaser inside a React page |
| `game/bus.js` | Carries messages between Phaser and React |
| `pages/CampusPage.jsx` | The campus page |
| `components/PlaceWindow.jsx` | The wooden window that opens when you press E at a place or a thing |
| `components/StatusPanel.jsx` | The small wooden panel in the top-left: health, energy, stress, level, money, time |
| `components/ShopSection.jsx` | One section of the shop inside the place window: the shelf, prices and Buy buttons |
| `components/BagPanel.jsx` | The bag button in the bottom-right, and the bag window (B): slots, use, wear, hold in hand |
| `components/ItemIcon.jsx` | Draws an item's pixel icon as sharp SVG squares |
| `game/intro.js` | The opening story: the camera tour, the senior and everything he says |
| `components/Prologue.jsx` | The story before the campus: HSC result, admission letter, home, the night bus, the title |
| `game/prologueArt.js` | The pixel house and the pixel bus of the prologue |
| `components/PixelArt.jsx` | Draws any pixel picture (rows of letters) as sharp squares; the item icons use it too |
| `components/IntroOverlay.jsx` | The cinema bars, the captions and the speech box of the opening story |
| `game/outfits.js` | How caps, glasses, the gamchha, the scarf and the backpack look on the player, from each side |
| `game/itemIcons.js` | The pixel icons of the shop items, one letter per pixel, used by React and by Phaser |
| `components/QuestPanel.jsx` | The quest panel in the top-right: the main quest (★) and the side quests, from Java |
| `game/openPlaces.js` | The tea stall and the notice board, drawn pixel by pixel |
| `tasks/` | The task screens (`QuizTask`, `FocusTask`, `TypingTask`, `MathTask`, `FindTask`, `TimingTask`) and their rules in plain `.js` files, with tests |
| `tasks/questions.js` | The quiz questions: each course, and CHAT, HEALTH, CLUB. Add more here: the right answer goes first |
| `index.css` | The pixel frames (`pixel-panel`, `pixel-slot`) used by the windows and buttons |
| `assets/ui/` | The panel, bar and button pictures, and the icons in `assets/ui/icons/` |
| `assets/campus-tiles.png` | The campus pictures: 486 tiles of 16 x 16 pixels |
| `assets/rooms/` | The pictures for inside the buildings: floors and walls, and one file per piece of furniture |

### Try changing something
- **Walk faster:** change `WALKING_SPEED` in `player.js`.
- **Move a building:** change its `x` and `y` in `BUILDINGS` in `campusMap.js`.
- **Use another character:** add 81 to each number in `STANDING` in `player.js`.
- **Move furniture:** change its `x` and `y` in `ROOMS` in `interiors.js`. To add a new piece, copy its picture
  from the pack's `furniture/` folder into `assets/rooms/furniture/` and add its size to `SOLID` or `FLAT`.

After changing the map or a room, run `npm test`. It checks that the player can still walk to every place,
and to every spot inside each room.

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
Almost all the pictures are free to use (CC0 licence):
- The campus: Kenney's "RPG Urban Pack" (kenney.nl/assets/rpg-urban-pack), 16 x 16 pixel tiles.
- Inside the buildings: JaiGod's "RPG Pixel Pack" (github.com/JaiGod/rpg-pixel-pack): the interior tileset
  and 48 pieces of furniture, 32 x 32 pixel tiles. The pack is twice as detailed as the campus, so inside
  a building the student and the other people are drawn twice as big.
  The blackboard is drawn by the code, because the pack has none.
- The windows and the status panel: the wooden panel, bars and button slots are also from the RPG Pixel Pack
  (its `assets/ui/` folder, CC0).

One exception: the six icons in `assets/ui/icons/` (heart, lightning, fire, coin, hourglass, book) were cut out
of a downloaded "pixel art game collection" icon sheet from a stock picture site. Those sites usually ask for
a credit line. **Still to do:** find the site and the author, and write their credit here. Only the small
icons are in the project, never the original EPS or JPG files.

## Things to watch out for
- **Typing in React:** Phaser holds on to the keys it uses, so letters like W, A, S, D and E may not type
  in a text box while the campus is open. Keep text boxes, like the student's name, on other screens.
- **Size:** Phaser makes the website bigger, about 500 KB to download in total. Load the campus page only
  when it is needed, so the login page stays fast.
- **Phones:** there is no keyboard on a phone, so this version is for computers.
