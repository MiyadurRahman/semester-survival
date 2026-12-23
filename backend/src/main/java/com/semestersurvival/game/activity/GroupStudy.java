package com.semestersurvival.game.activity;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.Random;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.game.student.StatType;
import com.semestersurvival.game.student.Student;

/** Studying with friends in the library. You need some friends first. */
public class GroupStudy extends Activity {

    private final Course course;
    private final Random random;

    public GroupStudy(Course course, Random random) {
        super(ActivityType.GROUP_STUDY, GameRules.GROUP_STUDY_ENERGY, GameRules.GROUP_STUDY_STRESS);
        this.course = course;
        this.random = random;
    }

    @Override
    public Optional<String> problem(Student student, TimeSlot slot) {
        if (slot == TimeSlot.NIGHT) {
            return Optional.of("The library is closed at night");
        }
        if (student.get(StatType.SOCIAL) < GameRules.GROUP_STUDY_NEEDS_SOCIAL) {
            return Optional.of("You don't know enough people for a group study yet");
        }
        return Optional.empty();
    }

    @Override
    protected String applyEffect(Student student, TimeSlot slot, double studyPower) {
        double learned = student.progressIn(course).learn(GameRules.GROUP_STUDY_KNOWLEDGE * studyPower);

        Course other = anotherCourse();
        student.progressIn(other).learn(GameRules.GROUP_STUDY_EXTRA_KNOWLEDGE * studyPower);
        student.change(StatType.SOCIAL, GameRules.GROUP_STUDY_SOCIAL);
        return String.format(Locale.US, "Studied %s with friends: +%.1f knowledge, and a little %s",
                course.code(), learned, other.code());
    }

    private Course anotherCourse() {
        List<Course> others = new ArrayList<>(List.of(Course.values()));
        others.remove(course);
        return others.get(random.nextInt(others.size()));
    }
}
