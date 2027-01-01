package com.semestersurvival.game.quest;

import static com.semestersurvival.game.activity.ActivityType.ADDA;
import static com.semestersurvival.game.activity.ActivityType.ATTEND_CLASS;
import static com.semestersurvival.game.activity.ActivityType.ATTEND_LAB;
import static com.semestersurvival.game.activity.ActivityType.CLUB;
import static com.semestersurvival.game.activity.ActivityType.EXERCISE;
import static com.semestersurvival.game.activity.ActivityType.GROUP_STUDY;
import static com.semestersurvival.game.activity.ActivityType.SELF_STUDY;
import static com.semestersurvival.game.activity.ActivityType.SLEEP;
import static com.semestersurvival.game.activity.ActivityType.TUITION;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import java.util.Set;

import com.semestersurvival.game.course.Course;
import com.semestersurvival.game.student.Student;

/** Makes a new quest, picked at random from the ideas that make sense for this student right now. */
class RandomQuests {

    private final Random random;

    RandomQuests(Random random) {
        this.random = random;
    }

    /** @param avoid titles of quests the student already has, so the same quest isn't given twice */
    Quest next(Student student, Set<String> avoid) {
        List<Quest> ideas = ideas(student);
        List<Quest> fresh = ideas.stream().filter(quest -> !avoid.contains(quest.getTitle())).toList();
        List<Quest> choices = fresh.isEmpty() ? ideas : fresh;
        return choices.get(random.nextInt(choices.size()));
    }

    private List<Quest> ideas(Student student) {
        Course course = Course.values()[random.nextInt(Course.values().length)];
        List<Quest> ideas = new ArrayList<>(List.of(
                new ActivityQuest("Attend a " + course.code() + " class", "Classroom", Reward.xp(20), 1, course, ATTEND_CLASS),
                new ActivityQuest("Study " + course.code() + " two times", "Library", Reward.xp(30).minusStress(5), 2, course,
                        SELF_STUDY, GROUP_STUDY),
                new ActivityQuest("Do a lab class", "Computer lab", Reward.xp(25), 1, null, ATTEND_LAB),
                new ActivityQuest("Have tea with friends", "Tea stall", Reward.xp(15).plusEnergy(5), 1, null, ADDA),
                new ActivityQuest("Go for a run on the field", "Football field", Reward.xp(20).minusStress(5), 1, null, EXERCISE),
                new ActivityQuest("Take part in a club", "Club room", Reward.xp(25).plusMoney(100), 1, null, CLUB),
                new ActivityQuest("Rest in your room", "Your room", Reward.xp(10).minusStress(5), 1, null, SLEEP)));

        // Tuition quests only make sense once there is a tuition job, and finding one only before
        if (student.hasTuitionJob()) {
            ideas.add(new ActivityQuest("Teach your tuition student", "Student's house", Reward.xp(25), 1, null, TUITION));
            ideas.add(new EarnMoneyQuest(1000, student, Reward.xp(40).minusStress(10)));
        } else {
            ideas.add(new TuitionJobQuest(Reward.xp(30)));
        }
        return ideas;
    }
}
