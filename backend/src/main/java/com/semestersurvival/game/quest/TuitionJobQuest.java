package com.semestersurvival.game.quest;

import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.game.student.Student;

/** Done as soon as the student has a tuition job. Looking for one only works sometimes, so it may take a few tries. */
public class TuitionJobQuest extends Quest {

    public TuitionJobQuest(Reward reward) {
        super("Find a tuition job", "Notice board", 1, reward);
    }

    @Override
    protected int measure(int progress, ActivityType activity, Course course, Student student) {
        return student.hasTuitionJob() ? 1 : 0;
    }
}
