package com.semestersurvival.game.quest;

import java.util.EnumSet;
import java.util.Set;

import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.game.student.Student;

/** "Do this activity N times", like "Attend a CSE 201 class" or "Study CSE 203 two times". */
public class ActivityQuest extends Quest {

    private final Set<ActivityType> activities;
    private final Course course;

    /**
     * @param times      how many times to do it
     * @param course     only activities for this course count; null means any course, or none
     * @param activities the activities that count, like self-study and group study for "Study"
     */
    public ActivityQuest(String title, String place, Reward reward, int times, Course course,
            ActivityType first, ActivityType... more) {
        super(title, place, times, reward);
        this.activities = EnumSet.of(first, more);
        this.course = course;
    }

    @Override
    protected int measure(int progress, ActivityType activity, Course activityCourse, Student student) {
        boolean counts = activities.contains(activity) && (course == null || course == activityCourse);
        return counts ? progress + 1 : progress;
    }
}
