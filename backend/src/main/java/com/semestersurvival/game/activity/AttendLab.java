package com.semestersurvival.game.activity;

import java.util.Locale;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.game.course.CourseProgress;
import com.semestersurvival.game.student.Student;

/** The OOP lab class: tiring, but it teaches more than a normal class. */
public class AttendLab extends Activity {

    public AttendLab() {
        super(ActivityType.ATTEND_LAB, GameRules.LAB_ENERGY, GameRules.LAB_STRESS);
    }

    @Override
    protected String applyEffect(Student student, TimeSlot slot, double studyPower) {
        CourseProgress lab = student.progressIn(Course.OOP_LAB);
        lab.countClassAttended();
        double learned = lab.learn(GameRules.LAB_KNOWLEDGE * studyPower);
        return String.format(Locale.US, "Attended the OOP lab: +%.1f knowledge", learned);
    }
}
