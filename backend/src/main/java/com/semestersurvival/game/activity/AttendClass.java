package com.semestersurvival.game.activity;

import java.util.Locale;

import com.semestersurvival.game.GameRules;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.game.course.CourseProgress;
import com.semestersurvival.game.student.Student;

/** Going to class: a little knowledge, and it counts for attendance. */
public class AttendClass extends Activity {

    private final Course course;

    public AttendClass(Course course) {
        super(ActivityType.ATTEND_CLASS, GameRules.CLASS_ENERGY, GameRules.CLASS_STRESS);
        this.course = course;
    }

    @Override
    protected String applyEffect(Student student, TimeSlot slot, double studyPower) {
        CourseProgress progress = student.progressIn(course);
        progress.countClassAttended();
        double learned = progress.learn(GameRules.CLASS_KNOWLEDGE * studyPower);
        return String.format(Locale.US, "Attended %s: +%.1f knowledge", course.code(), learned);
    }
}
