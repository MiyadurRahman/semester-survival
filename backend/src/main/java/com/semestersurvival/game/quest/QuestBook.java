package com.semestersurvival.game.quest;

import static com.semestersurvival.game.activity.ActivityType.ADDA;
import static com.semestersurvival.game.activity.ActivityType.ASSIGNMENT;
import static com.semestersurvival.game.activity.ActivityType.ATTEND_CLASS;
import static com.semestersurvival.game.activity.ActivityType.ATTEND_LAB;
import static com.semestersurvival.game.activity.ActivityType.SLEEP;
import static com.semestersurvival.game.activity.ActivityType.TUITION;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.HashSet;
import java.util.List;
import java.util.Random;
import java.util.Set;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.game.student.Student;

/**
 * The student's quests: one main quest and a few side quests, so there is always something to do.
 *
 * <p>The main quests first follow a short story that shows the player around the campus.
 * After that, and for the side quests, {@link RandomQuests} makes new ones forever.
 */
public class QuestBook {

    private final Student student;
    private final Deque<Quest> story = new ArrayDeque<>(story());
    private final RandomQuests randomQuests;
    private final List<Quest> side = new ArrayList<>();
    private Quest main;

    public QuestBook(Student student, Random random) {
        this.student = student;
        this.randomQuests = new RandomQuests(random);
        main = story.poll();
        fillSideQuests();
    }

    /** The first main quests, always the same and in this order. */
    private static List<Quest> story() {
        return List.of(
                new ActivityQuest("Attend your first OOP class", "Classroom", Reward.xp(30), 1, Course.OOP, ATTEND_CLASS),
                new ActivityQuest("Have tea with your new friends", "Tea stall", Reward.xp(20).minusStress(5), 1, null, ADDA),
                new TuitionJobQuest(Reward.xp(40)),
                new ActivityQuest("Teach your first tuition", "Student's house", Reward.xp(30).plusMoney(200), 1, null, TUITION),
                new ActivityQuest("Start the OOP assignment", "Library", Reward.xp(30), 1, null, ASSIGNMENT),
                new ActivityQuest("Do your first lab class", "Computer lab", Reward.xp(30), 1, null, ATTEND_LAB),
                new ActivityQuest("Take a nap in your room", "Your room", Reward.xp(20).plusEnergy(10), 1, null, SLEEP));
    }

    /**
     * The student just did an activity: move every quest on, give the rewards of the finished ones,
     * and give new quests in their place.
     *
     * @return a line for each finished quest, like "Quest complete: Attend your first OOP class (+30 XP)", and one for a new level
     */
    public List<String> record(ActivityType activity, Course course) {
        int levelBefore = student.getLevel();
        List<String> finished = new ArrayList<>();

        for (Quest quest : active()) {
            quest.record(activity, course, student);
            if (quest.isDone()) {
                quest.getReward().giveTo(student);
                finished.add("Quest complete: " + quest.getTitle() + " (" + quest.getReward().describe() + ")");
            }
        }
        if (main.isDone()) {
            main = story.isEmpty() ? randomQuests.next(student, titlesInUse()) : story.poll();
        }
        side.removeIf(Quest::isDone);
        fillSideQuests();

        if (student.getLevel() > levelBefore) {
            finished.add("Level up! You are now level " + student.getLevel());
        }
        return finished;
    }

    public Quest getMain() {
        return main;
    }

    public List<Quest> getSide() {
        return List.copyOf(side);
    }

    private List<Quest> active() {
        List<Quest> active = new ArrayList<>(side);
        active.addFirst(main);
        return active;
    }

    private void fillSideQuests() {
        while (side.size() < GameRules.SIDE_QUESTS) {
            side.add(randomQuests.next(student, titlesInUse()));
        }
    }

    /** No two quests with the same title, and no side quest that the story will ask for later. */
    private Set<String> titlesInUse() {
        Set<String> titles = new HashSet<>();
        for (Quest quest : story) {
            titles.add(quest.getTitle());
        }
        for (Quest quest : side) {
            titles.add(quest.getTitle());
        }
        if (main != null) {
            titles.add(main.getTitle());
        }
        return titles;
    }
}
