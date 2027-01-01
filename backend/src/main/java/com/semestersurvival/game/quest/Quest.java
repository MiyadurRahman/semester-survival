package com.semestersurvival.game.quest;

import com.semestersurvival.game.activity.ActivityType;
import com.semestersurvival.game.course.Course;
import com.semestersurvival.game.student.Student;

/**
 * Something the game asks the player to do, like "Study CSE 203 two times".
 *
 * <p>After every activity the {@link QuestBook} calls {@link #record}. Each kind of quest decides
 * for itself what counts, in {@link #measure}: an activity, money earned, a tuition job found...
 */
public abstract class Quest {

    private final String title;
    private final String place;
    private final int goal;
    private final Reward reward;
    private int progress;

    /**
     * @param place where on the campus to do it, like "Library"; null if it can be done anywhere
     * @param goal  how much progress finishes it, like 2 for "two times"
     */
    protected Quest(String title, String place, int goal, Reward reward) {
        if (goal < 1) {
            throw new IllegalArgumentException("A quest needs a goal of at least 1");
        }
        this.title = title;
        this.place = place;
        this.goal = goal;
        this.reward = reward;
    }

    /** The student just did an activity: update how far this quest is. */
    public final void record(ActivityType activity, Course course, Student student) {
        progress = Math.clamp(measure(progress, activity, course, student), 0, goal);
    }

    /**
     * The new progress, after this activity.
     *
     * @param progress the progress before it
     * @param course   the course of the activity, or null if it has none
     */
    protected abstract int measure(int progress, ActivityType activity, Course course, Student student);

    public boolean isDone() {
        return progress >= goal;
    }

    public String getTitle() {
        return title;
    }

    public String getPlace() {
        return place;
    }

    public int getGoal() {
        return goal;
    }

    public int getProgress() {
        return progress;
    }

    public Reward getReward() {
        return reward;
    }
}
