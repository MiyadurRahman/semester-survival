package com.semestersurvival.game.activity;

import java.util.Locale;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.game.student.Student;

/** Studying one course alone: tiring, but it gives more knowledge than a class. */
public class SelfStudy extends Activity {

    private final Course course;

    public SelfStudy(Course course) {
        super(ActivityType.SELF_STUDY, GameRules.SELF_STUDY_ENERGY, GameRules.SELF_STUDY_STRESS);
        this.course = course;
    }

    @Override
    protected String applyEffect(Student student, TimeSlot slot, double studyPower) {
        double learned = student.progressIn(course).learn(GameRules.SELF_STUDY_KNOWLEDGE * studyPower);
        return String.format(Locale.US, "Studied %s: +%.1f knowledge", course.code(), learned);
    }
}
